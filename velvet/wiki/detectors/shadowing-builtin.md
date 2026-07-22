---
rule: shadowing-builtin
class: ShadowingBuiltin
impact: LOW
confidence: HIGH
category: shadowing
module: shadowing_builtin.py
tags: [detector, impact/low, cat/shadowing]
---

# Built-in symbol shadowing

**Rule:** `shadowing-builtin` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/shadowing|shadowing]]

A declaration (state variable, local, function, modifier, or

## Recommendation
Rename declarations that shadow built-ins.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/shadowing]]
- Tested by fixtures: `fixtures/detectors/shadowing-builtin/`
- Source: `src/velvet/detectors/shadowing_builtin.py` (class `ShadowingBuiltin`)

## Related detectors (same category)
- [[detectors/shadowing-abstract|shadowing-abstract]]
- [[detectors/shadowing-local|shadowing-local]]
- [[detectors/shadowing-state|shadowing-state]]
