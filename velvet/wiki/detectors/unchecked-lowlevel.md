---
rule: unchecked-lowlevel
class: UncheckedLowlevel
impact: MEDIUM
confidence: MEDIUM
category: unchecked
module: unchecked_lowlevel.py
tags: [detector, impact/medium, cat/unchecked]
---

# Unchecked low-level call return value

**Rule:** `unchecked-lowlevel` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/unchecked|unchecked]]

The success flag returned by a low-level call is ignored; low-level calls return false on failure instead of reverting, so execution continues as if the interaction succeeded

## Recommendation
Capture and check the success flag

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/unchecked]]
- Tested by fixtures: `fixtures/detectors/unchecked-lowlevel/`
- Source: `src/velvet/detectors/unchecked_lowlevel.py` (class `UncheckedLowlevel`)

## Related detectors (same category)
- [[detectors/unchecked-send|unchecked-send]]
- [[detectors/unchecked-transfer|unchecked-transfer]]
