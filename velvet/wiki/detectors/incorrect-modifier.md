---
rule: incorrect-modifier
class: IncorrectModifier
impact: LOW
confidence: HIGH
category: incorrect
module: incorrect_modifier.py
tags: [detector, impact/low, cat/incorrect]
---

# Modifier path neither executes _ nor reverts

**Rule:** `incorrect-modifier` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/incorrect|incorrect]]

A modifier contains a code path that neither executes the placeholder _ nor reverts; on that path the modified function's body is silently skipped and the function returns its default values.

## Recommendation
Make every modifier path either execute _ or revert

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/incorrect]]
- Tested by fixtures: `fixtures/detectors/incorrect-modifier/`
- Source: `src/velvet/detectors/incorrect_modifier.py` (class `IncorrectModifier`)

## Related detectors (same category)
- [[detectors/incorrect-equality|incorrect-equality]]
- [[detectors/incorrect-exp|incorrect-exp]]
- [[detectors/incorrect-return|incorrect-return]]
- [[detectors/incorrect-shift|incorrect-shift]]
- [[detectors/incorrect-unary|incorrect-unary]]
- [[detectors/incorrect-using-for|incorrect-using-for]]
