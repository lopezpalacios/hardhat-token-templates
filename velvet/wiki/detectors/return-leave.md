---
rule: return-leave
class: ReturnLeave
impact: HIGH
confidence: MEDIUM
category: return
module: return_leave.py
tags: [detector, impact/high, cat/return]
---

# Assembly return bypasses the Solidity return path

**Rule:** `return-leave` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/return|return]]

_No description in detector docs._

## Recommendation
Replace the assembly return with leave when the Solidity function should resume its normal return path.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/return]]
- Tested by fixtures: `fixtures/detectors/return-leave/`
- Source: `src/velvet/detectors/return_leave.py` (class `ReturnLeave`)

## Related detectors (same category)
- [[detectors/return-bomb|return-bomb]]
