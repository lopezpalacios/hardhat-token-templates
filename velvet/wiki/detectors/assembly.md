---
rule: assembly
class: Assembly
impact: INFORMATIONAL
confidence: HIGH
category: assembly
module: assembly.py
tags: [detector, impact/informational, cat/assembly]
---

# Assembly usage

**Rule:** `assembly` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/assembly|assembly]]

Inline assembly bypasses Solidity's safety checks (type

## Recommendation
Avoid assembly unless strictly necessary; document and test each block thoroughly.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/assembly]]
- Tested by fixtures: `fixtures/detectors/assembly/`
- Source: `src/velvet/detectors/assembly.py` (class `Assembly`)

## Related detectors (same category)
_(no siblings in this category)_
