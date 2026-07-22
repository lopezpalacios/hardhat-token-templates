---
rule: encode-packed-collision
class: EncodePackedCollision
impact: HIGH
confidence: HIGH
category: encode
module: encode_packed_collision.py
tags: [detector, impact/high, cat/encode]
---

# abi.encodePacked with multiple variable-length arguments

**Rule:** `encode-packed-collision` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/encode|encode]]

abi.encodePacked concatenates arguments without length delimiters. With two or more variable-length arguments

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/encode]]
- Tested by fixtures: `fixtures/detectors/encode-packed-collision/`
- Source: `src/velvet/detectors/encode_packed_collision.py` (class `EncodePackedCollision`)

## Related detectors (same category)
_(no siblings in this category)_
