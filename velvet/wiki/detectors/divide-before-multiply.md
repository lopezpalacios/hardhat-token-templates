---
rule: divide-before-multiply
class: DivideBeforeMultiply
impact: MEDIUM
confidence: MEDIUM
category: divide
module: divide_before_multiply.py
tags: [detector, impact/medium, cat/divide]
---

# Division before multiplication truncates precision

**Rule:** `divide-before-multiply` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/divide|divide]]

_No description in detector docs._

## Recommendation
Reorder to multiply before dividing (principal * daysStaked /

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/divide]]
- Tested by fixtures: `fixtures/detectors/divide-before-multiply/`
- Source: `src/velvet/detectors/divide_before_multiply.py` (class `DivideBeforeMultiply`)

## Related detectors (same category)
_(no siblings in this category)_
