---
type: log
tags: [lint, graph-health]
updated: 2026-07-23
---

# Lint — graph health

## [2026-07-23] Audit of ingested source graphs

Measured wikilink density, broken links, orphans, frontmatter on the two knowledge-graph sources.

| Source | Notes | Avg out-deg | Broken links | Orphans | Frontmatter |
|---|---|---|---|---|---|
| [[sources/paycodex]] | 328 | 5.2 ✅ | 26 (2%) ✅ | ~0 ✅ | 0% ⚠️ |
| [[sources/paycodex-onchain]] | 205 | 3.4 | **182 (26%)** 🔴 | **57 (28%)** 🔴 | 0% ⚠️ |

### Findings / TODO
- 🔴 **paycodex-onchain: repair 182 broken links + reconnect 57 orphans.** Priority.
- ⚠️ **Both: add YAML frontmatter** so Dataview/graph tooling works (this wiki does; the source
  vaults don't). Candidate for an automated frontmatter-injection pass.
- ✅ paycodex is a healthy graph; use its linking density as the target.
- Next lint should also check *this* wiki (no orphans rule from [[SCHEMA]]).

## [2026-07-23] Repair pass — paycodex-onchain

Executed the flagged repair on [[sources/paycodex-onchain]]:
- Created **92 concept stub pages** (each with backlinks) resolving all dangling `[[wikilinks]]`
- **Reconnected 52 orphans** via directory READMEs
- Removed malformed/empty links

**Result: broken 26%→0%, orphans 28%→0%** (2 residual are `[[...]]` syntax examples in
CONTRIBUTING.md). Pushed to `lopezpalacios/paycodex-onchain`. [[sources/paycodex]] was already
healthy — no repair needed. Remaining: add YAML frontmatter to both source vaults (Dataview).
