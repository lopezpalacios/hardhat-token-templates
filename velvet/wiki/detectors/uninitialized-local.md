---
rule: uninitialized-local
class: UninitializedLocal
impact: MEDIUM
confidence: MEDIUM
category: uninitialized
module: uninitialized_local.py
tags: [detector, impact/medium, cat/uninitialized]
---

# Uninitialized local variable read

**Rule:** `uninitialized-local` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/uninitialized|uninitialized]]

A local variable is read before it is assigned on every path. Uninitialized locals hold whatever data was at their stack/memory location; for storage pointers a write through them overwrites arbitrary storage slots.

## Recommendation
Initialize every local at declaration, or ensure all paths assign it before any use.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/uninitialized]]
- Tested by fixtures: `fixtures/detectors/uninitialized-local/`
- Source: `src/velvet/detectors/uninitialized_local.py` (class `UninitializedLocal`)

## Related detectors (same category)
- [[detectors/uninitialized-fptr-cst|uninitialized-fptr-cst]]
- [[detectors/uninitialized-state|uninitialized-state]]
- [[detectors/uninitialized-storage|uninitialized-storage]]
