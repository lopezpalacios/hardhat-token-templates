---
rule: pyth-deprecated-functions
class: PythDeprecatedFunctions
impact: MEDIUM
confidence: HIGH
category: pyth
module: pyth_deprecated_functions.py
tags: [detector, impact/medium, cat/pyth]
---

# Deprecated Pyth price-feed function used

**Rule:** `pyth-deprecated-functions` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/pyth|pyth]]

_No description in detector docs._

## Recommendation
Migrate to the current Pyth API (getPriceNoOlderThan,

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/pyth]]
- Tested by fixtures: `fixtures/detectors/pyth-deprecated-functions/`
- Source: `src/velvet/detectors/pyth_deprecated_functions.py` (class `PythDeprecatedFunctions`)

## Related detectors (same category)
- [[detectors/pyth-unchecked-confidence|pyth-unchecked-confidence]]
- [[detectors/pyth-unchecked-publishtime|pyth-unchecked-publishtime]]
