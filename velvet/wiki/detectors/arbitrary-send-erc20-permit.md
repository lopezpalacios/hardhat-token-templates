---
rule: arbitrary-send-erc20-permit
class: ArbitrarySendErc20Permit
impact: HIGH
confidence: MEDIUM
category: arbitrary
module: arbitrary_send_erc20_permit.py
tags: [detector, impact/high, cat/arbitrary]
---

# transferFrom with arbitrary from after permit

**Rule:** `arbitrary-send-erc20-permit` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/arbitrary|arbitrary]]

A function calls an ERC-20 permit and then transferFrom with a from address that is not msg.sender. permit authorizes the spender but does not bind whose tokens are pulled, so an attacker can drain any holder who signed a permit for the contract.

## Recommendation
Use msg.sender as the from argument of transferFrom after a permit, or authenticate the permit signer and the transferFrom from address.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/arbitrary]]
- Tested by fixtures: `fixtures/detectors/arbitrary-send-erc20-permit/`
- Source: `src/velvet/detectors/arbitrary_send_erc20_permit.py` (class `ArbitrarySendErc20Permit`)

## Related detectors (same category)
- [[detectors/arbitrary-send-erc20|arbitrary-send-erc20]]
- [[detectors/arbitrary-send-eth|arbitrary-send-eth]]
