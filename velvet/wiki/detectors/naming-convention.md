---
rule: naming-convention
class: NamingConvention
impact: INFORMATIONAL
confidence: HIGH
category: naming
module: naming_convention.py
tags: [detector, impact/informational, cat/naming]
---

# Solidity naming convention violation

**Rule:** `naming-convention` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/naming|naming]]

Identifiers that violate the Solidity style guide: contracts/libraries in CapWords, functions/variables in mixedCase, constants in UPPER_CASE_WITH_UNDERSCORES.

## Recommendation
Rename identifiers to follow the Solidity style guide.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/naming]]
- Tested by fixtures: `fixtures/detectors/naming-convention/`
- Source: `src/velvet/detectors/naming_convention.py` (class `NamingConvention`)

## Related detectors (same category)
_(no siblings in this category)_
