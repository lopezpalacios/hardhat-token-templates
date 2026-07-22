---
rule: incorrect-exp
class: IncorrectExp
impact: HIGH
confidence: MEDIUM
category: incorrect
module: incorrect_exp.py
tags: [detector, impact/high, cat/incorrect]
---

# Bitwise XOR ^ used where exponentiation ** was intended

**Rule:** `incorrect-exp` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/incorrect|incorrect]]

The bitwise-XOR operator ^ is used between constant operands in a context that strongly suggests exponentiation (e.g.

## Recommendation
Use ** for exponentiation (10**18) or scientific notation (1e18).

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-exp/`
- Source: `src/velvet/detectors/incorrect_exp.py` (class `IncorrectExp`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-unary|incorrect-unary]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
