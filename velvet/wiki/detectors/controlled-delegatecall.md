---
rule: controlled-delegatecall
class: ControlledDelegatecall
impact: HIGH
confidence: MEDIUM
category: controlled
module: controlled_delegatecall.py
tags: [detector, impact/high, cat/controlled]
---

# Controlled delegatecall destination

**Rule:** `controlled-delegatecall` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/controlled|controlled]]

delegatecall executes foreign code in the caller's storage and balance context; a user-chosen destination lets an attacker overwrite any storage slot, steal funds, or destroy the

## Recommendation
Avoid delegatecall to user-supplied addresses; whitelist implementation addresses or use established proxy patterns with immutable/trusted targets.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/controlled]]
- Tested by fixtures: `fixtures/detectors/controlled-delegatecall/`
- Source: `src/velvet/detectors/controlled_delegatecall.py` (class `ControlledDelegatecall`)

## Related detectors (same category)
- [[detectors/controlled-array-length|controlled-array-length]]
