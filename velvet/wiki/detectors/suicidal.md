---
rule: suicidal
class: Suicidal
impact: HIGH
confidence: HIGH
category: suicidal
module: suicidal.py
tags: [detector, impact/high, cat/suicidal]
---

# Unprotected selfdestruct (any caller can destroy the contract)

**Rule:** `suicidal` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/suicidal|suicidal]]

A function that any user can call leads to execution of selfdestruct, letting anyone destroy the contract and

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/suicidal]]
- Tested by fixtures: `fixtures/detectors/suicidal/`
- Source: `src/velvet/detectors/suicidal.py` (class `Suicidal`)

## Related detectors (same category)
_(no siblings in this category)_
