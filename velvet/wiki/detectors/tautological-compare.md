---
rule: tautological-compare
class: TautologicalCompare
impact: MEDIUM
confidence: HIGH
category: tautological
module: tautological_compare.py
tags: [detector, impact/medium, cat/tautological]
---

# Comparison of identical expressions

**Rule:** `tautological-compare` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/tautological|tautological]]

A comparison whose two operands are the same expression

## Recommendation
Compare against the intended distinct operand, or remove the dead check.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/tautological]]
- Tested by fixtures: `fixtures/detectors/tautological-compare/`
- Source: `src/velvet/detectors/tautological_compare.py` (class `TautologicalCompare`)

## Related detectors (same category)
_(no siblings in this category)_
