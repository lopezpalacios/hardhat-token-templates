---
rule: reentrancy-benign
class: ReentrancyBenign
impact: LOW
confidence: MEDIUM
category: reentrancy
module: reentrancy_benign.py
tags: [detector, impact/low, cat/reentrancy]
---

# Benign reentrancy (non-gating state write after external call)

**Rule:** `reentrancy-benign` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

An external call is followed by a write to a state variable that is not used to gate the call or meter a value transfer, so re-entering the function has the same effect as two consecutive legitimate calls.

## Recommendation
Apply the checks-effects-interactions pattern anyway, or document that the ordering is intentional.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-benign/`
- Source: `src/velvet/detectors/reentrancy_benign.py` (class `ReentrancyBenign`)

## Related detectors (same category)
- [[detectors/reentrancy-balance|reentrancy-balance]]
- [[detectors/reentrancy-eth|reentrancy-eth]]
- [[detectors/reentrancy-events|reentrancy-events]]
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]]
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]]
