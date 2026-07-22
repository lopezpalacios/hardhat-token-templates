---
rule: abiencoderv2-array
class: AbiEncoderV2Array
impact: HIGH
confidence: HIGH
category: abiencoderv2
module: abiencoderv2_array.py
tags: [detector, impact/high, cat/abiencoderv2]
---

# abi.encode on a multi-dimensional storage array (buggy encoder)

**Rule:** `abiencoderv2-array` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/abiencoderv2|abiencoderv2]]

solc 0.4.7-0.5.9 contain a bug in the ABI encoder v2: when a multi-dimensional array is passed to abi.encode, elements are encoded with an off-by-one shift, silently producing wrong byte data.

## Recommendation
Compile with solc >= 0.5.10.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/abiencoderv2]]
- Tested by fixtures: `fixtures/detectors/abiencoderv2-array/`
- Source: `src/velvet/detectors/abiencoderv2_array.py` (class `AbiEncoderV2Array`)

## Related detectors (same category)
_(no siblings in this category)_
