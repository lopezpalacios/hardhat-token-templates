---
rule: rtlo
class: Rtlo
impact: HIGH
confidence: HIGH
category: rtlo
module: rtlo.py
tags: [detector, impact/high, cat/rtlo]
---

# Right-to-left-override control character in source

**Rule:** `rtlo` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/rtlo|rtlo]]

The source contains a Unicode bidirectional override character

## Recommendation
Remove bidirectional override characters from the source; reject files containing U+202A-U+202E or U+2066-U+2069.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/rtlo]]
- Tested by fixtures: `fixtures/detectors/rtlo/`
- Source: `src/velvet/detectors/rtlo.py` (class `Rtlo`)

## Related detectors (same category)
_(no siblings in this category)_
