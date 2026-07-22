---
rule: incorrect-return
class: IncorrectReturn
impact: HIGH
confidence: MEDIUM
category: incorrect
module: incorrect_return.py
tags: [detector, impact/high, cat/incorrect]
---

# Assembly return inside an internal function

**Rule:** `incorrect-return` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/incorrect|incorrect]]

_No description in detector docs._

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-return/`
- Source: `src/velvet/detectors/incorrect_return.py` (class `IncorrectReturn`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-unary|incorrect-unary]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
