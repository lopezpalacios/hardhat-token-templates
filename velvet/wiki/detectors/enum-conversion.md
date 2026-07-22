---
rule: enum-conversion
class: EnumConversion
impact: MEDIUM
confidence: HIGH
category: enum
module: enum_conversion.py
tags: [detector, impact/medium, cat/enum]
---

# Integer-to-enum conversion without range check (buggy compiler)

**Rule:** `enum-conversion` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/enum|enum]]

solc < 0.4.5 performs no range check when converting an integer to an enum type; out-of-range inputs produce undefined enum values.

## Recommendation
Use a modern compiler; if stuck on old solc, manually range-check the input before the conversion.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/enum]]
- Tested by fixtures: `fixtures/detectors/enum-conversion/`
- Source: `src/velvet/detectors/enum_conversion.py` (class `EnumConversion`)

## Related detectors (same category)
_(no siblings in this category)_
