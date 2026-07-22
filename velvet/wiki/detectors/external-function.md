---
rule: external-function
class: ExternalFunction
impact: OPTIMIZATION
confidence: HIGH
category: external
module: external_function.py
tags: [detector, impact/optimization, cat/external]
---

# Public function that is never called internally

**Rule:** `external-function` · **Impact:** [[impact/OPTIMIZATION|OPTIMIZATION]] · **Confidence:** HIGH · **Category:** [[categories/external|external]]

A public function is never called internally. Declaring it external lets arguments stay in calldata (avoiding a copy to

## Recommendation
Change public to external (and prefer calldata for array/struct

## Graph links
- Impact hub → [[impact/OPTIMIZATION]]
- Category hub → [[categories/external]]
- Tested by fixtures: `fixtures/detectors/external-function/`
- Source: `src/velvet/detectors/external_function.py` (class `ExternalFunction`)

## Related detectors (same category)
_(no siblings in this category)_
