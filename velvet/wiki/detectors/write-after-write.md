---
rule: write-after-write
class: WriteAfterWrite
impact: MEDIUM
confidence: HIGH
category: write
module: write_after_write.py
tags: [detector, impact/medium, cat/write]
---

# Variable written twice without an intervening read

**Rule:** `write-after-write` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/write|write]]

A local/state variable is written and then written again on a path with no read of the variable between the two writes; the first write is dead — frequently the residue of an incomplete refactor.

## Recommendation
Remove the dead write or restructure so intermediate values are actually used.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/write]]
- Tested by fixtures: `fixtures/detectors/write-after-write/`
- Source: `src/velvet/detectors/write_after_write.py` (class `WriteAfterWrite`)

## Related detectors (same category)
_(no siblings in this category)_
