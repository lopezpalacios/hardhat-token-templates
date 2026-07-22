---
rule: msg-value-loop
class: MsgValueLoop
impact: HIGH
confidence: MEDIUM
category: msg
module: msg_value_loop.py
tags: [detector, impact/high, cat/msg]
---

# msg.value inside a loop

**Rule:** `msg-value-loop` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/msg|msg]]

msg.value keeps the same value for the whole transaction; reading it inside a loop credits or spends the full amount once per iteration, minting unbacked internal balance.

## Recommendation
Pass an explicit per-recipient amounts array and require

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/msg]]
- Tested by fixtures: `fixtures/detectors/msg-value-loop/`
- Source: `src/velvet/detectors/msg_value_loop.py` (class `MsgValueLoop`)

## Related detectors (same category)
_(no siblings in this category)_
