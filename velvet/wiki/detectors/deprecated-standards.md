---
rule: deprecated-standards
class: DeprecatedStandards
impact: INFORMATIONAL
confidence: HIGH
category: deprecated
module: deprecated_standards.py
tags: [detector, impact/informational, cat/deprecated]
---

# Deprecated Solidity constructs

**Rule:** `deprecated-standards` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/deprecated|deprecated]]

The code uses constructs that are deprecated or removed from Solidity (throw, constant as a function modifier, sha3, suicide, callcode, msg.gas, block.blockhash, now, var,

## Recommendation
Replace each deprecated construct with its modern equivalent

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/deprecated]]
- Tested by fixtures: `fixtures/detectors/deprecated-standards/`
- Source: `src/velvet/detectors/deprecated_standards.py` (class `DeprecatedStandards`)

## Related detectors (same category)
_(no siblings in this category)_
