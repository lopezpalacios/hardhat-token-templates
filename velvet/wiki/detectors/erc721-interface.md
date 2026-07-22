---
rule: erc721-interface
class: Erc721Interface
impact: MEDIUM
confidence: HIGH
category: erc721
module: erc721_interface.py
tags: [detector, impact/medium, cat/erc721]
---

# Incorrect ERC-721 function interface

**Rule:** `erc721-interface` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/erc721|erc721]]

A function matches an ERC-721 method name/parameters (ownerOf, balanceOf, transferFrom, safeTransferFrom, approve, setApprovalForAll, getApproved, isApprovedForAll,

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/erc721]]
- Tested by fixtures: `fixtures/detectors/erc721-interface/`
- Source: `src/velvet/detectors/erc721_interface.py` (class `Erc721Interface`)

## Related detectors (same category)
_(no siblings in this category)_
