---
rule: unimplemented-functions
class: UnimplementedFunctions
impact: INFORMATIONAL
confidence: HIGH
category: unimplemented
module: unimplemented_functions.py
tags: [detector, impact/informational, cat/unimplemented]
---

# Contract leaves inherited functions unimplemented

**Rule:** `unimplemented-functions` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/unimplemented|unimplemented]]

A most-derived contract that is not marked abstract inherits

## Recommendation
Implement every inherited function, or mark the contract abstract.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/unimplemented]]
- Tested by fixtures: `fixtures/detectors/unimplemented-functions/`
- Source: `src/velvet/detectors/unimplemented_functions.py` (class `UnimplementedFunctions`)

## Related detectors (same category)
_(no siblings in this category)_
