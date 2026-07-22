---
rule: controlled-array-length
class: ControlledArrayLength
impact: HIGH
confidence: MEDIUM
category: controlled
module: controlled_array_length.py
tags: [detector, impact/high, cat/controlled]
---

# Array length assigned from user-controlled value

**Rule:** `controlled-array-length` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/controlled|controlled]]

On solc versions that allow direct array.length assignment, setting the length of a storage array from user-controlled input corrupts storage layout: array data slots overlap other state variables, giving arbitrary storage writes.

## Recommendation
Never assign array.length from user input; use push/pop

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/controlled]]
- Tested by fixtures: `fixtures/detectors/controlled-array-length/`
- Source: `src/velvet/detectors/controlled_array_length.py` (class `ControlledArrayLength`)

## Related detectors (same category)
- [[detectors/controlled-delegatecall|controlled-delegatecall]]
