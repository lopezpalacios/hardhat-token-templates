# Adding Velvet to another repo's CI

**Author:** marmayer. **Companion to:** the Velvet technical review (issue #45) and
[`docs/velvet-vs-slither-review.md`](velvet-vs-slither-review.md)

Every command below was actually run, including a clean install into a throwaway
virtualenv with nothing else pre-installed, to confirm it works from zero.

---

## 1. Installing Velvet

Velvet is an internal tool, not published on PyPI. With git access to wherever it's
hosted, install it straight into a CI runner with pip's git support, pointing at the
`velvet/` subdirectory:

```bash
pip install "git+https://<git-host>/<org>/<repo>.git#subdirectory=velvet"
```

Add `@<commit-or-tag>` before the `#subdirectory=` part to pin a specific version once
the source location and API have settled. Until then, tracking the default branch is
fine.

Verified from a completely clean virtualenv, no packages pre-installed:

```bash
pip install "git+https://<git-host>/<org>/<repo>.git#subdirectory=velvet"
velvet --version
# velvet 0.3.1
```

This single command resolved dependencies, built the wheel from `velvet/pyproject.toml`,
and produced a working `velvet` CLI. Note: Velvet's own SARIF metadata references
`github.com/velvet-analyzer/velvet`, which does not exist yet. Don't build anything
around that URL, use the actual internal location instead.

## 2. Verified CLI behavior

```bash
velvet TARGET \
  --json velvet-results.json \
  --sarif velvet-results.sarif \
  --fail-on high \
  --exclude-dependencies \
  --filter-paths "node_modules|test"
```

- `--json` / `--sarif`: Slither-compatible JSON (`success`, `error`,
  `results.detectors[]`) and standard SARIF 2.1.0, confirmed by inspecting real output.
  SARIF is what GitHub's code-scanning upload action expects.
- `--fail-on high`: genuinely gates the exit code. Confirmed it returns exit 1 when a
  real high-severity finding exists, not just on a crash.
- `--exclude-dependencies`: skips findings from vendored/`node_modules` dependency code,
  scanning only the target repo's own contracts.

### The one thing that will silently break the scan on any repo

**Point `TARGET` at the project root (`.`), never at a subdirectory like `contracts/`.**

Verified directly: running Velvet against a bare `contracts/` subdirectory throws
`ParserError: Source "@openzeppelin/contracts/..." not found` for every
OpenZeppelin-derived import. It can't resolve `node_modules` imports without
Hardhat/Foundry/Brownie project context, which it only picks up via auto-detection when
pointed at the actual project root. The exit code was still 0 when this happened: errors
printed to stderr, but reported as a successful run with fewer findings. This matches
the "compilation failure can look like a clean scan" risk already flagged in the Velvet
review (issue #45, §6.2), reproduced live rather than theoretical. Always run `velvet .`
from the repo root.

## 3. CI job template

Drop this into any repo's GitHub Actions workflow. It only depends on the target repo
having a Solidity project Velvet can auto-detect (Hardhat, Foundry, or Brownie) at its
root.

```yaml
  velvet:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Install Velvet
        run: pip install "git+https://<git-host>/<org>/<repo>.git#subdirectory=velvet"
      - name: Run Velvet
        run: |
          velvet . \
            --json velvet-results.json \
            --sarif velvet-results.sarif \
            --exclude-dependencies \
            --filter-paths "node_modules|test" \
            --no-fail
      - name: Upload SARIF to code scanning
        if: always()
        uses: github/codeql-action/upload-sarif@v3
        with:
          sarif_file: velvet-results.sarif
```

Notes:

- `--no-fail` instead of `--fail-on high`, for now. See §4. Don't make this a blocking
  check yet.
- `if: always()` on the SARIF upload, so a Velvet crash (the parser `NameError` in issue
  #45 §6.1 is unfixed) doesn't also swallow findings produced before the crash.
- `python-version: "3.12"`: Velvet requires Python 3.10 or newer. Pin whatever the
  target repo already standardizes on, as long as it clears that floor.
- The job is self-contained: install Python, install Velvet, run it, upload results. It
  drops into a repo with an existing Node/Hardhat-only CI without touching other jobs.

## 4. When to make it a required (blocking) check

**Status: not yet.** Everything on the original blocker list is fixed in code, but
only on branch `marmayer/velvet-p1-fixes`, not merged to `main`. A `pip install` from
§1 today still pulls the unfixed version.

Fixed on that branch:
- Parser crash on `type(uint256).max` (`expr_parser.py:236`)
- Silent success on partial compile failure (`success: true` with fewer findings
  instead of an error)
- Three detector gaps vs. Slither: `reentrancy-events` missed events depending only
  on function parameters, `unused-return` missed partially-discarded multi-value
  returns, `timestamp` missed a tainted parameter passed as `block.timestamp` at
  every call site. Details in that branch's commit history.

All verified: 799 tests pass (747 unit + 52 integration), no regressions, each fix
has its own positive and negative fixture.

**Once `marmayer/velvet-p1-fixes` merges to `main`, do this:**
1. Pin the install command in §1 and §3 to the merged commit or a tag, instead of
   tracking the default branch.
2. In the §3 job template, change `--no-fail` to `--fail-on high`.
3. Add the job to required status checks in branch protection.

## 5. General pattern: adding a new static analyzer to CI

Not Velvet-specific. Reusable for the next tool:

1. Confirm the CLI's actual exit-code contract before trusting it. Run it against a
   target known to have a finding, and separately against one that will fail to parse.
   If the exit codes match, the tool isn't safe as a blocking gate yet.
2. Point every static analyzer at the project root, not an arbitrary subdirectory.
   Import/remapping resolution depends on framework auto-detection, which only triggers
   from the real project root.
3. Land the job as advisory before it's a gate. Run it, capture output (SARIF/JSON),
   surface it (code scanning, PR comment, artifact). Don't fail builds on it until it's
   been watched running clean on real PRs for a while.
4. Give it its own job, not a step bolted onto an existing one. Isolates its dependency
   footprint and keeps its failure mode from masking another tool's results.
5. Pin a version or commit once a tool's output format matters for reproducibility. A
   moving default-branch target is fine while iterating, risky once other repos depend
   on stable output.
6. Only promote to required/blocking after the tool's own maturity gaps are closed.
   Track that as an explicit checklist, not a vague "once it's stable."
