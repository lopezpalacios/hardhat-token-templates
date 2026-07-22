---
rule: reused-constructor
class: ReusedConstructor
impact: MEDIUM
confidence: MEDIUM
category: reused
module: reused_constructor.py
tags: [detector, impact/medium, cat/reused]
---

# Base constructor called with arguments from multiple sites

**Rule:** `reused-constructor` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/reused|reused]]

The same base constructor is invoked with arguments from two different places in one inheritance hierarchy; only one invocation actually runs and the other is silently ignored, leaving initialization different from what each intermediate contract assumed.

## Recommendation
Call the shared base constructor from exactly one place

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/reused]]
- Tested by fixtures: `fixtures/detectors/reused-constructor/`
- Source: `src/velvet/detectors/reused_constructor.py` (class `ReusedConstructor`)

## Related detectors (same category)
_(no siblings in this category)_
