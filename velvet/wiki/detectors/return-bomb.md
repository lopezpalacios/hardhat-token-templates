---
rule: return-bomb
class: ReturnBomb
impact: LOW
confidence: MEDIUM
category: return
module: return_bomb.py
tags: [detector, impact/low, cat/return]
---

# Low-level call copies unbounded returndata into memory

**Rule:** `return-bomb` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/return|return]]

A low-level call's returndata is implicitly copied to memory

## Recommendation
Cap copied returndata (assembly returndatacopy with a max

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/return]]
- Tested by fixtures: `fixtures/detectors/return-bomb/`
- Source: `src/velvet/detectors/return_bomb.py` (class `ReturnBomb`)

## Related detectors (same category)
- [[detectors/return-leave|return-leave]]
