---
rule: unused-return
class: UnusedReturn
impact: MEDIUM
confidence: MEDIUM
category: unused
module: unused_return.py
tags: [detector, impact/medium, cat/unused]
---

# Return value of a pure/view call is discarded

**Rule:** `unused-return` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/unused|unused]]

The return value of a pure/view-like call is discarded even though the result was the whole point of the call (e.g.

## Recommendation
Assign and use the return value, or remove the dead call.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/unused]]
- Tested by fixtures: `fixtures/detectors/unused-return/`
- Source: `src/velvet/detectors/unused_return.py` (class `UnusedReturn`)

## Related detectors (same category)
- [[detectors/unused-state|unused-state]]
