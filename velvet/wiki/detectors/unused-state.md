---
rule: unused-state
class: UnusedState
impact: INFORMATIONAL
confidence: HIGH
category: unused
module: unused_state.py
tags: [detector, impact/informational, cat/unused]
---

# Unused state variable

**Rule:** `unused-state` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/unused|unused]]

State variables that are never read by any function (written

## Recommendation
Remove unused state variables (or document why they must remain, e.g. storage-layout compatibility in upgradeable

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/unused]]
- Tested by fixtures: `fixtures/detectors/unused-state/`
- Source: `src/velvet/detectors/unused_state.py` (class `UnusedState`)

## Related detectors (same category)
- [[detectors/unused-return|unused-return]]
