---
rule: uninitialized-fptr-cst
class: UninitializedFunctionPointerConstructor
impact: LOW
confidence: HIGH
category: uninitialized
module: uninitialized_fptr_cst.py
tags: [detector, impact/low, cat/uninitialized]
---

# Uninitialized function pointer call in a constructor

**Rule:** `uninitialized-fptr-cst` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/uninitialized|uninitialized]]

solc 0.4.5-0.4.26 and 0.5.0-0.5.8 accept constructor code that calls an internal function pointer variable that was never assigned; the call jumps to an invalid target and the deployment reverts.

## Recommendation
Assign the function pointer before calling it, or compile with solc >= 0.5.9 which rejects the code.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/uninitialized]]
- Tested by fixtures: `fixtures/detectors/uninitialized-fptr-cst/`
- Source: `src/velvet/detectors/uninitialized_fptr_cst.py` (class `UninitializedFunctionPointerConstructor`)

## Related detectors (same category)
- [[detectors/uninitialized-local|uninitialized-local]]
- [[detectors/uninitialized-state|uninitialized-state]]
- [[detectors/uninitialized-storage|uninitialized-storage]]
