---
rule: incorrect-using-for
class: IncorrectUsingFor
impact: INFORMATIONAL
confidence: HIGH
category: incorrect
module: incorrect_using_for.py
tags: [detector, impact/informational, cat/incorrect]
---

# using-for directive binds a library with no matching function

**Rule:** `incorrect-using-for` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/incorrect|incorrect]]

A using Library for Type statement where the library declares no function whose first parameter matches Type. The directive has no effect; the compiler accepts it, so the author's intent silently fails.

## Recommendation
Attach the library to a type its functions actually accept, or add a matching function to the library.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-using-for/`
- Source: `src/velvet/detectors/incorrect_using_for.py` (class `IncorrectUsingFor`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-modifier|incorrect-modifier]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-unary|incorrect-unary]]
