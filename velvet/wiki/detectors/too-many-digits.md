---
rule: too-many-digits
class: TooManyDigits
impact: INFORMATIONAL
confidence: MEDIUM
category: too
module: too_many_digits.py
tags: [detector, impact/informational, cat/too]
---

# Numeric literal has too many digits

**Rule:** `too-many-digits` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** MEDIUM · **Category:** [[categories/too|too]]

A numeric literal is written as a long run of digits without ether/time suffixes, scientific notation, or digit separators. Miscounting the zeros is a classic source of 10x/100x value bugs.

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/too]]
- Tested by fixtures: `fixtures/detectors/too-many-digits/`
- Source: `src/velvet/detectors/too_many_digits.py` (class `TooManyDigits`)

## Related detectors (same category)
_(no siblings in this category)_
