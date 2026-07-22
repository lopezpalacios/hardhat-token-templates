---
rule: array-by-reference
class: ArrayByReference
impact: HIGH
confidence: HIGH
category: array
module: array_by_reference.py
tags: [detector, impact/high, cat/array]
---

# Array passed by value to a function that modifies it

**Rule:** `array-by-reference` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/array|array]]

A storage array is passed to a function whose parameter is declared without the storage location, so the callee works on a copy; modifications the author expected to persist are silently lost.

## Recommendation
Make data locations explicit; declare the parameter storage when mutation of the caller's array is intended.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/array]]
- Tested by fixtures: `fixtures/detectors/array-by-reference/`
- Source: `src/velvet/detectors/array_by_reference.py` (class `ArrayByReference`)

## Related detectors (same category)
_(no siblings in this category)_
