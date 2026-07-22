---
rule: assert-state-change
class: AssertStateChange
impact: INFORMATIONAL
confidence: HIGH
category: assert
module: assert_state_change.py
tags: [detector, impact/informational, cat/assert]
---

# Assert condition modifies state

**Rule:** `assert-state-change` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/assert|assert]]

The argument expression of an assert contains a state-changing

## Recommendation
Perform the state change separately, then assert a side-effect-free invariant; use require when the check itself is part of the logic.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/assert]]
- Tested by fixtures: `fixtures/detectors/assert-state-change/`
- Source: `src/velvet/detectors/assert_state_change.py` (class `AssertStateChange`)

## Related detectors (same category)
_(no siblings in this category)_
