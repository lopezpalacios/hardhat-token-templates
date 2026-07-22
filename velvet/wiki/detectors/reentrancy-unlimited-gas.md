---
rule: reentrancy-unlimited-gas
class: ReentrancyUnlimitedGas
impact: INFORMATIONAL
confidence: MEDIUM
category: reentrancy
module: reentrancy_unlimited_gas.py
tags: [detector, impact/informational, cat/reentrancy]
---

# Reentrancy limited by the send/transfer gas stipend

**Rule:** `reentrancy-unlimited-gas` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

A function sends Ether through send or transfer (fixed 2300 gas

## Recommendation
Apply checks-effects-interactions (update state before moving

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-unlimited-gas/`
- Source: `src/velvet/detectors/reentrancy_unlimited_gas.py` (class `ReentrancyUnlimitedGas`)

## Related detectors (same category)
- [[detectors/reentrancy-balance|reentrancy-balance]]
- [[detectors/reentrancy-benign|reentrancy-benign]]
- [[detectors/reentrancy-eth|reentrancy-eth]]
- [[detectors/reentrancy-events|reentrancy-events]]
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]]
