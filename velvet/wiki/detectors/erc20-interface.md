---
rule: erc20-interface
class: Erc20Interface
impact: MEDIUM
confidence: HIGH
category: erc20
module: erc20_interface.py
tags: [detector, impact/medium, cat/erc20]
---

# Incorrect ERC-20 function interface

**Rule:** `erc20-interface` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/erc20|erc20]]

A function's signature matches an ERC-20 method (transfer,

## Recommendation
Return the correct types for all ERC-20 functions (transfer,

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/erc20]]
- Tested by fixtures: `fixtures/detectors/erc20-interface/`
- Source: `src/velvet/detectors/erc20_interface.py` (class `Erc20Interface`)

## Related detectors (same category)
- [[detectors/erc20-indexed|erc20-indexed]]
