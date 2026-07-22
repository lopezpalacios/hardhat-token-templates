---
rule: optimism-deprecation
class: OptimismDeprecation
impact: LOW
confidence: HIGH
category: optimism
module: optimism_deprecation.py
tags: [detector, impact/low, cat/optimism]
---

# Call to a deprecated Optimism predeploy function

**Rule:** `optimism-deprecation` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/optimism|optimism]]

_No description in detector docs._

## Recommendation
Stop calling the deprecated function; read blob/base-fee scalars through the updated GasPriceOracle API

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/optimism]]
- Tested by fixtures: `fixtures/detectors/optimism-deprecation/`
- Source: `src/velvet/detectors/optimism_deprecation.py` (class `OptimismDeprecation`)

## Related detectors (same category)
_(no siblings in this category)_
