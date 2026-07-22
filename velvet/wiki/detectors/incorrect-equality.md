---
rule: incorrect-equality
class: IncorrectEquality
impact: MEDIUM
confidence: HIGH
category: incorrect
module: incorrect_equality.py
tags: [detector, impact/medium, cat/incorrect]
---

# Strict equality against a balance

**Rule:** `incorrect-equality` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/incorrect|incorrect]]

_No description in detector docs._

## Recommendation
Use >= / <= range comparisons for balance thresholds.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-equality/`
- Source: `src/velvet/detectors/incorrect_equality.py` (class `IncorrectEquality`)

## Related detectors (same category)
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-unary|incorrect-unary]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
