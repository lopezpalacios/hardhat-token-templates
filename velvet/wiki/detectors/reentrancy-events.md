---
rule: reentrancy-events
class: ReentrancyEvents
impact: LOW
confidence: MEDIUM
category: reentrancy
module: reentrancy_events.py
tags: [detector, impact/low, cat/reentrancy]
---

# Reentrancy corrupting event order or values

**Rule:** `reentrancy-events` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/reentrancy|reentrancy]]

A function emits an event whose parameters depend on state that can change during an external call made earlier in the same function, so a re-entrant execution produces out-of-order or duplicated event values.

## Recommendation
Emit events before external calls

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/reentrancy]]
- Tested by fixtures: `fixtures/detectors/reentrancy-events/`
- Source: `src/velvet/detectors/reentrancy_events.py` (class `ReentrancyEvents`)

## Related detectors (same category)
- [[detectors/reentrancy-balance|reentrancy-balance]]
- [[detectors/reentrancy-benign|reentrancy-benign]]
- [[detectors/reentrancy-eth|reentrancy-eth]]
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]]
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]]
