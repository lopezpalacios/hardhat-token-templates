---
rule: tautology
class: Tautology
impact: MEDIUM
confidence: HIGH
category: tautology
module: tautology.py
tags: [detector, impact/medium, cat/tautology]
---

# Comparison is a tautology or contradiction by type range

**Rule:** `tautology` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/tautology|tautology]]

A comparison between an integer expression and a constant is always true or always false given the type's value range

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/tautology]]
- Tested by fixtures: `fixtures/detectors/tautology/`
- Source: `src/velvet/detectors/tautology.py` (class `Tautology`)

## Related detectors (same category)
_(no siblings in this category)_
