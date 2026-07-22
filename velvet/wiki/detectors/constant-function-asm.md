---
rule: constant-function-asm
class: ConstantFunctionAsm
impact: MEDIUM
confidence: MEDIUM
category: constant
module: constant_function_asm.py
tags: [detector, impact/medium, cat/constant]
---

# Constant/view/pure function contains inline assembly

**Rule:** `constant-function-asm` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/constant|constant]]

A function declared constant/view/pure contains inline assembly. Before Solidity 0.5 the compiler did not enforce these attributes, so the assembly can mutate state; callers compiled with >= 0.5 use STATICCALL and every such state change makes the call revert.

## Recommendation
Remove state mutations from constant functions; recompile with a modern Solidity version where the compiler enforces view/pure.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/constant]]
- Tested by fixtures: `fixtures/detectors/constant-function-asm/`
- Source: `src/velvet/detectors/constant_function_asm.py` (class `ConstantFunctionAsm`)

## Related detectors (same category)
- [[detectors/constant-function-state|constant-function-state]]
