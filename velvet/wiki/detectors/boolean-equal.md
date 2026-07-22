---
rule: boolean-equal
class: BooleanEqual
impact: INFORMATIONAL
confidence: HIGH
category: boolean
module: boolean_equal.py
tags: [detector, impact/informational, cat/boolean]
---

# Boolean compared to a boolean literal

**Rule:** `boolean-equal` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/boolean|boolean]]

A boolean expression is compared to a boolean literal

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/boolean]]
- Tested by fixtures: `fixtures/detectors/boolean-equal/`
- Source: `src/velvet/detectors/boolean_equal.py` (class `BooleanEqual`)

## Related detectors (same category)
- [[detectors/boolean-cst|boolean-cst]]
