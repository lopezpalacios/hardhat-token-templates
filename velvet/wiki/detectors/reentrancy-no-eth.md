---
rule: reentrancy-no-eth
class: ReentrancyNoEth
impact: MEDIUM
confidence: MEDIUM
category: reentrancy
module: reentrancy_no_eth.py
tags: [detector, impact/medium, cat/reentrancy]
---

# Reentrancy without Ether transfer

**Rule:** `reentrancy-no-eth` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

A function makes an external call that moves no Ether and updates a state variable read on the path to the call only afterwards. Re-entering the function observes the stale state and can corrupt accounting or bypass a one-shot guard.

## Recommendation
Apply the checks-effects-interactions pattern (set flags and

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-no-eth/`
- Source: `src/velvet/detectors/reentrancy_no_eth.py` (class `ReentrancyNoEth`)

## Related detectors (same category)
- [[detectors/reentrancy-balance|reentrancy-balance]]
- [[detectors/reentrancy-benign|reentrancy-benign]]
- [[detectors/reentrancy-eth|reentrancy-eth]]
- [[detectors/reentrancy-events|reentrancy-events]]
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]]
