---
rule: dead-code
class: DeadCode
impact: INFORMATIONAL
confidence: MEDIUM
category: dead
module: dead_code.py
tags: [detector, impact/informational, cat/dead]
---

# Function is never called

**Rule:** `dead-code` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** MEDIUM · **Category:** [[categories/dead|dead]]

An internal function or library routine with no call sites in the call graph reachable from the contract's public entry points; dead code increases audit surface and usually signals incomplete refactors.

## Recommendation
Delete unused functions, or wire them into the intended call paths.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/dead]]
- Tested by fixtures: `fixtures/detectors/dead-code/`
- Source: `src/velvet/detectors/dead_code.py` (class `DeadCode`)

## Related detectors (same category)
_(no siblings in this category)_
