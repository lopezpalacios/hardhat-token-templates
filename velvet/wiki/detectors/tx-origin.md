---
rule: tx-origin
class: TxOrigin
impact: MEDIUM
confidence: MEDIUM
category: tx
module: tx_origin.py
tags: [detector, impact/medium, cat/tx]
---

# tx.origin used for authorization

**Rule:** `tx-origin` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/tx|tx]]

tx.origin is the externally-owned account that started the transaction chain; a malicious intermediary contract can pass a

## Recommendation
Use msg.sender for authorization instead of tx.origin.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/tx]]
- _(no dedicated fixture directory)_
- Source: `src/velvet/detectors/tx_origin.py` (class `TxOrigin`)

## Related detectors (same category)
_(no siblings in this category)_
