---
rule: reentrancy-eth
class: ReentrancyEth
impact: HIGH
confidence: MEDIUM
category: reentrancy
module: reentrancy_eth.py
tags: [detector, impact/high, cat/reentrancy]
---

# Reentrancy leading to Ether theft

**Rule:** `reentrancy-eth` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

A function sends Ether through a gas-unbounded external call to a potentially attacker-controlled address and only afterwards updates the state variable that authorized or metered the

## Recommendation
Apply the checks-effects-interactions pattern (update the state

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-eth/`
- Source: `src/velvet/detectors/reentrancy_eth.py` (class `ReentrancyEth`)

## Related detectors (same category)
- [[detectors/reentrancy-balance|reentrancy-balance]]
- [[detectors/reentrancy-benign|reentrancy-benign]]
- [[detectors/reentrancy-events|reentrancy-events]]
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]]
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]]
