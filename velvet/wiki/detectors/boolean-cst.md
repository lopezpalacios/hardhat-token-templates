---
rule: boolean-cst
class: BooleanCst
impact: MEDIUM
confidence: MEDIUM
category: boolean
module: boolean_cst.py
tags: [detector, impact/medium, cat/boolean]
---

# Boolean constant used as a condition

**Rule:** `boolean-cst` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/boolean|boolean]]

A boolean literal true/false participates in a conditional expression, logical operation, or loop condition in a way that makes one side constant — usually leftover debug code that silently disables or forces logic.

## Recommendation
Remove the constant and restore the intended condition; simplify boolean expressions.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/boolean]]
- Tested by fixtures: `fixtures/detectors/boolean-cst/`
- Source: `src/velvet/detectors/boolean_cst.py` (class `BooleanCst`)

## Related detectors (same category)
- [[detectors/boolean-equal|boolean-equal]]
