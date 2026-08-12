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

Do not add `--fail-on` or mark this job required in branch protection until this is
closed. It's a property of Velvet itself, so it gates every downstream repo equally.

**Resolved:** the parser `NameError` (`expr_parser.py:236`) and the `success: false`
on compilation failure bug are both fixed in code (`marmayer/velvet-p1-fixes`), but
not yet merged to `main`. Until that branch lands, a fresh `pip install` from this
doc's §1 command still pulls the unfixed versions. Re-check before relying on this.

**Resolved:** the three Slither-only parity gaps. Reproduced directly first (this
repo's own contracts, both tools' raw JSON diffed finding-by-finding, not just
counted) -- the original review's "near-identical, minor sensitivity difference"
characterization undersold two of these substantially -- then fixed and covered
with regression fixtures, in code on `marmayer/velvet-p1-fixes` (same not-yet-merged
caveat as above):

- **`reentrancy-events`.** Was a real gap, not "1 suppressed": Velvet only flagged an
  event if its arguments traced back to a *state variable*, missing events derived
  purely from the current call's own parameters (`AaveVault_lopezpalacios.deposit`/
  `borrow`/`repay` in this repo -- 3 of Slither's 7 findings). Now also counts
  parameter dependencies; `msg.sender`-style builtins stay exempt since they don't
  vary within a single call's own execution frame.
- **`unused-return`.** Was mostly by design (state-mutating calls are correctly out
  of scope), but one real gap: a multi-value `view` return with some but not all
  components discarded (`AaveVault.accountData`'s `getUserAccountData` 6-tuple, 2
  fields dropped) was invisible once any one component was read, because usage was
  tracked as one flag per call, not per return component. Now tracked per component.
- **`timestamp`.** Was closest to the original claim already -- 6 of Slither's 7
  "extra" findings were the same case as Velvet's, just reported over a wider line
  range -- but the 7th was real: a private helper whose parameter is
  `block.timestamp` at every call site (`UsdcStream_nutemmax.sol`'s `_vestedAmount`)
  was never connected back to `block.timestamp` for lack of interprocedural taint
  tracking. Now inferred, but only when *every* call site agrees, to avoid
  misattributing a parameter that's sometimes arbitrary caller input.

Each fix has a positive fixture reproducing the exact pattern found on this repo,
plus a negative fixture guarding the two broadened detectors against
over-flagging. Full detector suite (322 tests) and full non-integration suite (747
tests) pass with no regressions.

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
