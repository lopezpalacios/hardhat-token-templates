---
rule: unchecked-transfer
class: UncheckedTransfer
impact: HIGH
confidence: MEDIUM
category: unchecked
module: unchecked_transfer.py
tags: [detector, impact/high, cat/unchecked]
---

# Unchecked ERC-20 transfer return value

**Rule:** `unchecked-transfer` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/unchecked|unchecked]]

transfer/transferFrom calls whose boolean return value is ignored; tokens that return false instead of reverting make

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/unchecked]]
- Tested by fixtures: `fixtures/detectors/unchecked-transfer/`
- Source: `src/velvet/detectors/unchecked_transfer.py` (class `UncheckedTransfer`)

## Related detectors (same category)
- [[detectors/unchecked-lowlevel|unchecked-lowlevel]]
- [[detectors/unchecked-send|unchecked-send]]
