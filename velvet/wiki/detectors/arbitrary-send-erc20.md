---
rule: arbitrary-send-erc20
class: ArbitrarySendErc20
impact: HIGH
confidence: HIGH
category: arbitrary
module: arbitrary_send_erc20.py
tags: [detector, impact/high, cat/arbitrary]
---

# transferFrom uses an arbitrary from address

**Rule:** `arbitrary-send-erc20` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/arbitrary|arbitrary]]

An ERC-20 transferFrom whose from argument is not msg.sender lets an attacker spend any allowance users granted the contract, stealing their tokens.

## Recommendation
Always use msg.sender as the from argument of transferFrom (or use permit-style signatures that authorize the spender

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/arbitrary]]
- Tested by fixtures: `fixtures/detectors/arbitrary-send-erc20/`
- Source: `src/velvet/detectors/arbitrary_send_erc20.py` (class `ArbitrarySendErc20`)

## Related detectors (same category)
- [[detectors/arbitrary-send-erc20-permit|arbitrary-send-erc20-permit]]
- [[detectors/arbitrary-send-eth|arbitrary-send-eth]]
