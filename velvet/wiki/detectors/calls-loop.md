---
rule: calls-loop
class: CallsLoop
impact: LOW
confidence: MEDIUM
category: calls
module: calls_loop.py
tags: [detector, impact/low, cat/calls]
---

# External calls inside a loop

**Rule:** `calls-loop` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/calls|calls]]

A loop body contains an external call (call, transfer, send,

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/calls]]
- Tested by fixtures: `fixtures/detectors/calls-loop/`
- Source: `src/velvet/detectors/calls_loop.py` (class `CallsLoop`)

## Related detectors (same category)
_(no siblings in this category)_
