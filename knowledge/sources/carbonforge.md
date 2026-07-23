---
type: source
tags: [education, carbon-credits, solidity, tokenization]
sources: [carbonforge]
updated: 2026-07-23
---

# Source: carbonforge

**Origin:** local, vendored here at [`/carbonforge`](../../carbonforge). CryptoZombies-style
course teaching Solidity via **carbon-credit tokenization** (60 steps, 6 chapters, regex-graded).
Swiss-bank visual style (UBS branding removed).

## Structure
6 chapters (factory → ownership → advanced → payments/retirement → ERC-721 → frontend), a
Python regex check-engine, `CURRICULUM_REVIEW.md` gap analysis.

## Known gaps (from CURRICULUM_REVIEW)
Missing reentrancy/CEI, custom errors, enums, constructors, fungible ERC-20/1155 carbon,
testing & deployment. → links to [[concepts/static-analysis]] (the reentrancy lesson it lacks
is exactly what [[sources/velvet]] detects).

## Feeds these concepts
- Pedagogical sibling of [[sources/cmtat-course]]
