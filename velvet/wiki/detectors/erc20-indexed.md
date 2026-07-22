---
rule: erc20-indexed
class: Erc20Indexed
impact: INFORMATIONAL
confidence: HIGH
category: erc20
module: erc20_indexed.py
tags: [detector, impact/informational, cat/erc20]
---

# ERC-20 event parameters are not indexed

**Rule:** `erc20-indexed` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/erc20|erc20]]

Events named Transfer/Approval with the ERC-20 signature where the first two address parameters are not declared indexed; external tooling fails to filter/index logs for this token.

## Recommendation
Declare event Transfer(address indexed from, address indexed

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/erc20]]
- Tested by fixtures: `fixtures/detectors/erc20-indexed/`
- Source: `src/velvet/detectors/erc20_indexed.py` (class `Erc20Indexed`)

## Related detectors (same category)
- [[detectors/erc20-interface|erc20-interface]]
