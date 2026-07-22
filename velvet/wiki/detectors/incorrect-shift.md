---
rule: incorrect-shift
class: IncorrectShift
impact: HIGH
confidence: HIGH
category: incorrect
module: incorrect_shift.py
tags: [detector, impact/high, cat/incorrect]
---

# Shift in inline assembly with swapped operands

**Rule:** `incorrect-shift` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/incorrect|incorrect]]

Yul shift builtins shl/shr/sar take the shift amount first and the value second — the reverse of the Solidity operators. Passing the value first and a constant amount second silently computes the wrong result.

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-shift/`
- Source: `src/velvet/detectors/incorrect_shift.py` (class `IncorrectShift`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-unary|incorrect-unary]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
