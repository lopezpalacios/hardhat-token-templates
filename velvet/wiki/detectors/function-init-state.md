---
rule: function-init-state
class: FunctionInitState
impact: INFORMATIONAL
confidence: HIGH
category: function
module: function_init_state.py
tags: [detector, impact/informational, cat/function]
---

# State variable initialized from a function call or state read

**Rule:** `function-init-state` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/function|function]]

A state variable is initialized at declaration by calling a function that is not pure, or from another non-constant state variable. Initializers run in declaration order before the constructor, so the call observes a partially initialized contract.

## Recommendation
Initialize dependent values inside the constructor (or use

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/function]]
- Tested by fixtures: `fixtures/detectors/function-init-state/`
- Source: `src/velvet/detectors/function_init_state.py` (class `FunctionInitState`)

## Related detectors (same category)
_(no siblings in this category)_
