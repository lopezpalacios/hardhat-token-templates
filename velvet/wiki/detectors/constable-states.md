---
rule: constable-states
class: ConstableStates
impact: OPTIMIZATION
confidence: HIGH
category: constable
module: constable_states.py
tags: [detector, impact/optimization, cat/constable]
---

# State variables that could be declared constant

**Rule:** `constable-states` · **Impact:** [[impact/OPTIMIZATION|OPTIMIZATION]] · **Confidence:** HIGH · **Category:** [[categories/constable|constable]]

State variables assigned once at declaration and never modified afterwards should be declared constant: the value moves into bytecode, removing storage reads entirely.

## Recommendation
Add the `constant` keyword to never-changing variables with literal initializers.

## Graph links
- Impact hub → [[impact/OPTIMIZATION]]
- Category hub → [[categories/constable]]
- Tested by fixtures: `fixtures/detectors/constable-states/`
- Source: `src/velvet/detectors/constable_states.py` (class `ConstableStates`)

## Related detectors (same category)
_(no siblings in this category)_
