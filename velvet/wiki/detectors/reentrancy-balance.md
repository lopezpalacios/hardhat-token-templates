---
rule: reentrancy-balance
class: ReentrancyBalance
impact: HIGH
confidence: MEDIUM
category: reentrancy
module: reentrancy_balance.py
tags: [detector, impact/high, cat/reentrancy]
---

# Reentrancy leading to outdated balance check

**Rule:** `reentrancy-balance` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

A balance is snapshotted before an external call and compared again after it; a re-entrant execution manipulates the intermediate balance, so the post-call delta check is validated against a stale snapshot.

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-balance/`
- Source: `src/velvet/detectors/reentrancy_balance.py` (class `ReentrancyBalance`)

## Related detectors (same category)
- [[detectors/reentrancy-benign|reentrancy-benign]]
- [[detectors/reentrancy-eth|reentrancy-eth]]
- [[detectors/reentrancy-events|reentrancy-events]]
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]]
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]]
