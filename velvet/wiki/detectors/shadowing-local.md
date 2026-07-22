---
rule: shadowing-local
class: ShadowingLocal
impact: LOW
confidence: HIGH
category: shadowing
module: shadowing_local.py
tags: [detector, impact/low, cat/shadowing]
---

# Local variable shadows a state variable, function or event

**Rule:** `shadowing-local` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/shadowing|shadowing]]

A local declaration reuses the name of a state variable, function, event, or an outer local. Uses inside the scope bind to the local, so reads and writes that appear to target the contract-level declaration silently operate on the shadow.

## Recommendation
Rename the local declaration so it differs from every visible state variable, function and event.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/shadowing]]
- Tested by fixtures: `fixtures/detectors/shadowing-local/`
- Source: `src/velvet/detectors/shadowing_local.py` (class `ShadowingLocal`)

## Related detectors (same category)
- [[detectors/shadowing-abstract|shadowing-abstract]]
- [[detectors/shadowing-builtin|shadowing-builtin]]
- [[detectors/shadowing-state|shadowing-state]]
