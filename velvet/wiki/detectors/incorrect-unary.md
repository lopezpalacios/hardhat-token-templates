---
rule: incorrect-unary
class: IncorrectUnary
impact: LOW
confidence: MEDIUM
category: incorrect
module: incorrect_unary.py
tags: [detector, impact/low, cat/incorrect]
---

# Suspicious =+ / =- unary expression

**Rule:** `incorrect-unary` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/incorrect|incorrect]]

An assignment whose right-hand side is a unary +/- expression forms the suspicious =+ / =- token sequence: x =+ 1 parses as

## Recommendation
Replace with the compound assignment (+= / -=).

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-unary/`
- Source: `src/velvet/detectors/incorrect_unary.py` (class `IncorrectUnary`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
