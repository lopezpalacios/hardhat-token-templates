---
rule: locked-ether
class: LockedEther
impact: MEDIUM
confidence: HIGH
category: locked
module: locked_ether.py
tags: [detector, impact/medium, cat/locked]
---

# Contract locks received Ether

**Rule:** `locked-ether` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/locked|locked]]

The contract can receive Ether through a payable function but contains no operation that moves Ether out (no transfer, send,

## Recommendation
Add a withdrawal path (transfer/send/call with value or

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/locked]]
- Tested by fixtures: `fixtures/detectors/locked-ether/`
- Source: `src/velvet/detectors/locked_ether.py` (class `LockedEther`)

## Related detectors (same category)
_(no siblings in this category)_
