---
rule: unchecked-send
class: UncheckedSend
impact: MEDIUM
confidence: MEDIUM
category: unchecked
module: unchecked_send.py
tags: [detector, impact/medium, cat/unchecked]
---

# Unchecked send return value

**Rule:** `unchecked-send` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/unchecked|unchecked]]

The return value of address.send is ignored; send returns false on failure instead of reverting, so the contract

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/unchecked]]
- Tested by fixtures: `fixtures/detectors/unchecked-send/`
- Source: `src/velvet/detectors/unchecked_send.py` (class `UncheckedSend`)

## Related detectors (same category)
- [[detectors/unchecked-lowlevel|unchecked-lowlevel]]
- [[detectors/unchecked-transfer|unchecked-transfer]]
