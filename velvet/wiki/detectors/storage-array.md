---
rule: storage-array
class: StorageArray
impact: HIGH
confidence: MEDIUM
category: storage
module: storage_array.py
tags: [detector, impact/high, cat/storage]
---

# Negative value assigned to a signed integer storage array

**Rule:** `storage-array` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/storage|storage]]

solc 0.4.7-0.5.9 miscompile assignments of negative literals into signed-integer storage arrays: due to a sign-encoding bug, a stored -1 can read back as a positive value, corrupting any logic relying on negative sentinels.

## Recommendation
Compile with solc >= 0.5.10.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/storage]]
- Tested by fixtures: `fixtures/detectors/storage-array/`
- Source: `src/velvet/detectors/storage_array.py` (class `StorageArray`)

## Related detectors (same category)
_(no siblings in this category)_
