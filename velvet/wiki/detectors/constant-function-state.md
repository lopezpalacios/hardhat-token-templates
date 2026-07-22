---
rule: constant-function-state
class: ConstantFunctionState
impact: MEDIUM
confidence: MEDIUM
category: constant
module: constant_function_state.py
tags: [detector, impact/medium, cat/constant]
---

# Constant/view/pure function changes the state

**Rule:** `constant-function-state` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/constant|constant]]

A function declared constant/view/pure performs a state-changing operation (state variable write, event emission, contract

## Recommendation
Correct the function's mutability declaration or remove the state change; verify legacy contracts before calling them from 0.5+ code.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/constant]]
- Tested by fixtures: `fixtures/detectors/constant-function-state/`
- Source: `src/velvet/detectors/constant_function_state.py` (class `ConstantFunctionState`)

## Related detectors (same category)
- [[detectors/constant-function-asm|constant-function-asm]]
