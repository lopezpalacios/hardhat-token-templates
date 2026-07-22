---
rule: redundant-statements
class: RedundantStatements
impact: INFORMATIONAL
confidence: HIGH
category: redundant
module: redundant_statements.py
tags: [detector, impact/informational, cat/redundant]
---

# Statement has no effect

**Rule:** `redundant-statements` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/redundant|redundant]]

A statement consisting solely of an elementary type name, an identifier reference, a literal, or a pure expression with no side effects and no value consumer; it compiles to nothing and usually indicates unfinished code.

## Recommendation
Remove the dead statements, or complete the intended expression.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/redundant]]
- Tested by fixtures: `fixtures/detectors/redundant-statements/`
- Source: `src/velvet/detectors/redundant_statements.py` (class `RedundantStatements`)

## Related detectors (same category)
_(no siblings in this category)_
