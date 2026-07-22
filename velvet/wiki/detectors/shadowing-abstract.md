---
rule: shadowing-abstract
class: ShadowingAbstract
impact: MEDIUM
confidence: HIGH
category: shadowing
module: shadowing_abstract.py
tags: [detector, impact/medium, cat/shadowing]
---

# State variable shadows an abstract contract

**Rule:** `shadowing-abstract` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/shadowing|shadowing]]

A derived contract redeclares a state variable declared in an abstract base. The two occupy different storage slots, so the base's logic and the derived contract read and write different copies of what looks like one variable.

## Recommendation
Rename the derived variable or use the inherited one (with a

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/shadowing]]
- Tested by fixtures: `fixtures/detectors/shadowing-abstract/`
- Source: `src/velvet/detectors/shadowing_abstract.py` (class `ShadowingAbstract`)

## Related detectors (same category)
- [[detectors/shadowing-builtin|shadowing-builtin]]
- [[detectors/shadowing-local|shadowing-local]]
- [[detectors/shadowing-state|shadowing-state]]
