---
rule: void-cst
class: VoidCst
impact: LOW
confidence: HIGH
category: void
module: void_cst.py
tags: [detector, impact/low, cat/void]
---

# Explicit call to a base constructor that does nothing

**Rule:** `void-cst` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/void|void]]

A constructor explicitly invokes a base constructor that does

## Recommendation
Remove the no-op constructor call (or give the base a real

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/void]]
- Tested by fixtures: `fixtures/detectors/void-cst/`
- Source: `src/velvet/detectors/void_cst.py` (class `VoidCst`)

## Related detectors (same category)
_(no siblings in this category)_
