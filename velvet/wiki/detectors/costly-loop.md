---
rule: costly-loop
class: CostlyLoop
impact: INFORMATIONAL
confidence: MEDIUM
category: costly
module: costly_loop.py
tags: [detector, impact/informational, cat/costly]
---

# Expensive operation repeated inside a loop

**Rule:** `costly-loop` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** MEDIUM · **Category:** [[categories/costly|costly]]

A loop body repeatedly reads/writes a state variable (an extra

## Recommendation
Accumulate in a local variable inside the loop; write back to storage once after the loop (and read msg.value once into a

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/costly]]
- Tested by fixtures: `fixtures/detectors/costly-loop/`
- Source: `src/velvet/detectors/costly_loop.py` (class `CostlyLoop`)

## Related detectors (same category)
_(no siblings in this category)_
