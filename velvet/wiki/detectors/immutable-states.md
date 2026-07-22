---
rule: immutable-states
class: ImmutableStates
impact: OPTIMIZATION
confidence: HIGH
category: immutable
module: immutable_states.py
tags: [detector, impact/optimization, cat/immutable]
---

# State variables that could be declared immutable

**Rule:** `immutable-states` · **Impact:** [[impact/OPTIMIZATION|OPTIMIZATION]] · **Confidence:** HIGH · **Category:** [[categories/immutable|immutable]]

State variables assigned exactly once — in the constructor or at declaration — and never modified afterwards should be declared immutable: the value is embedded in the deployed bytecode, saving an SLOAD on every read.

## Recommendation
Declare constructor-set-once variables `immutable`.

## Graph links
- Impact hub → [[impact/OPTIMIZATION]]
- Category hub → [[categories/immutable]]
- Tested by fixtures: `fixtures/detectors/immutable-states/`
- Source: `src/velvet/detectors/immutable_states.py` (class `ImmutableStates`)

## Related detectors (same category)
_(no siblings in this category)_
