---
rule: var-read-using-this
class: VarReadUsingThis
impact: OPTIMIZATION
confidence: HIGH
category: var
module: var_read_using_this.py
tags: [detector, impact/optimization, cat/var]
---

# Public state variable read through this.<getter>()

**Rule:** `var-read-using-this` · **Impact:** [[impact/OPTIMIZATION|OPTIMIZATION]] · **Confidence:** HIGH · **Category:** [[categories/var|var]]

The contract reads its own public state variable through an

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/OPTIMIZATION]]
- Category hub → [[categories/var]]
- Tested by fixtures: `fixtures/detectors/var-read-using-this/`
- Source: `src/velvet/detectors/var_read_using_this.py` (class `VarReadUsingThis`)

## Related detectors (same category)
_(no siblings in this category)_
