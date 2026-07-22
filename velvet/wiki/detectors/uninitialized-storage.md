---
rule: uninitialized-storage
class: UninitializedStorage
impact: HIGH
confidence: HIGH
category: uninitialized
module: uninitialized_storage.py
tags: [detector, impact/high, cat/uninitialized]
---

# Uninitialized storage pointer

**Rule:** `uninitialized-storage` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/uninitialized|uninitialized]]

A local variable of struct/array type with storage location is read or written before being bound to a storage location. The uninitialized pointer aliases storage slot 0, silently overwriting the contract's first state variables (pre-0.5

## Recommendation
Bind the pointer when declaring it (Entry storage e =

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/uninitialized]]
- Tested by fixtures: `fixtures/detectors/uninitialized-storage/`
- Source: `src/velvet/detectors/uninitialized_storage.py` (class `UninitializedStorage`)

## Related detectors (same category)
- [[detectors/uninitialized-fptr-cst|uninitialized-fptr-cst]]
- [[detectors/uninitialized-local|uninitialized-local]]
- [[detectors/uninitialized-state|uninitialized-state]]
