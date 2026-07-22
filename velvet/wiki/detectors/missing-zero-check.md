---
rule: missing-zero-check
class: MissingZeroCheck
impact: LOW
confidence: MEDIUM
category: missing
module: missing_zero_check.py
tags: [detector, impact/low, cat/missing]
---

# Address parameter stored without zero-address validation

**Rule:** `missing-zero-check` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/missing|missing]]

An address taken from a function parameter is stored into

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/missing]]
- Tested by fixtures: `fixtures/detectors/missing-zero-check/`
- Source: `src/velvet/detectors/missing_zero_check.py` (class `MissingZeroCheck`)

## Related detectors (same category)
- [[detectors/missing-inheritance|missing-inheritance]]
