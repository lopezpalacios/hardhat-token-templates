---
rule: uninitialized-state
class: UninitializedState
impact: HIGH
confidence: HIGH
category: uninitialized
module: uninitialized_state.py
tags: [detector, impact/high, cat/uninitialized]
---

# Uninitialized state variable

**Rule:** `uninitialized-state` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/uninitialized|uninitialized]]

A state variable is read but never assigned anywhere in the codebase (no inline initializer, no constructor or setter

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/uninitialized]]
- Tested by fixtures: `fixtures/detectors/uninitialized-state/`
- Source: `src/velvet/detectors/uninitialized_state.py` (class `UninitializedState`)

## Related detectors (same category)
- [[detectors/uninitialized-fptr-cst|uninitialized-fptr-cst]]
- [[detectors/uninitialized-local|uninitialized-local]]
- [[detectors/uninitialized-storage|uninitialized-storage]]
