---
rule: delegatecall-loop
class: DelegatecallLoop
impact: HIGH
confidence: MEDIUM
category: delegatecall
module: delegatecall_loop.py
tags: [detector, impact/high, cat/delegatecall]
---

# Delegatecall inside a loop

**Rule:** `delegatecall-loop` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/delegatecall|delegatecall]]

A delegatecall inside a loop of a payable function re-uses the same msg.value on every iteration; delegated code that credits balances by msg.value counts the deposit multiple times.

## Recommendation
Never delegatecall into payable code inside a loop that relies on msg.value; track value explicitly (per-call amounts summing

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/delegatecall]]
- Tested by fixtures: `fixtures/detectors/delegatecall-loop/`
- Source: `src/velvet/detectors/delegatecall_loop.py` (class `DelegatecallLoop`)

## Related detectors (same category)
_(no siblings in this category)_
