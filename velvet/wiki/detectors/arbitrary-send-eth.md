---
rule: arbitrary-send-eth
class: ArbitrarySendEth
impact: HIGH
confidence: MEDIUM
category: arbitrary
module: arbitrary_send_eth.py
tags: [detector, impact/high, cat/arbitrary]
---

# Ether sent to an arbitrary, caller-controllable address

**Rule:** `arbitrary-send-eth` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/arbitrary|arbitrary]]

An unprotected function sends Ether to a destination the

## Recommendation
Require authorization for withdrawals and send funds only to addresses with a legitimate claim (pull-over-push payments

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/arbitrary]]
- Tested by fixtures: `fixtures/detectors/arbitrary-send-eth/`
- Source: `src/velvet/detectors/arbitrary_send_eth.py` (class `ArbitrarySendEth`)

## Related detectors (same category)
- [[detectors/arbitrary-send-erc20|arbitrary-send-erc20]]
- [[detectors/arbitrary-send-erc20-permit|arbitrary-send-erc20-permit]]
