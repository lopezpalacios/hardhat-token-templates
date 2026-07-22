---
rule: low-level-calls
class: LowLevelCalls
impact: INFORMATIONAL
confidence: HIGH
category: low
module: low_level_calls.py
tags: [detector, impact/informational, cat/low]
---

# Low level calls

**Rule:** `low-level-calls` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/low|low]]

_No description in detector docs._

## Recommendation
Prefer high-level interface calls; if low-level calls are required, check the success flag and verify target code

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/low]]
- Tested by fixtures: `fixtures/detectors/low-level-calls/`
- Source: `src/velvet/detectors/low_level_calls.py` (class `LowLevelCalls`)

## Related detectors (same category)
_(no siblings in this category)_
