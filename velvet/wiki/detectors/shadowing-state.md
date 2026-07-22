---
rule: shadowing-state
class: ShadowingState
impact: HIGH
confidence: HIGH
category: shadowing
module: shadowing_state.py
tags: [detector, impact/high, cat/shadowing]
---

# State variable shadowing

**Rule:** `shadowing-state` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/shadowing|shadowing]]

A derived contract re-declares a state variable that already exists in a base contract. The two variables occupy different storage slots; base-contract functions keep using the base slot, so the derived contract's assignment has no effect on base logic.

## Recommendation
Remove the duplicate declaration; assign the inherited

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/shadowing]]
- Tested by fixtures: `fixtures/detectors/shadowing-state/`
- Source: `src/velvet/detectors/shadowing_state.py` (class `ShadowingState`)

## Related detectors (same category)
- [[detectors/shadowing-abstract|shadowing-abstract]]
- [[detectors/shadowing-builtin|shadowing-builtin]]
- [[detectors/shadowing-local|shadowing-local]]
