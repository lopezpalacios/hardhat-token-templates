---
rule: pragma
class: Pragma
impact: INFORMATIONAL
confidence: HIGH
category: pragma
module: pragma.py
tags: [detector, impact/informational, cat/pragma]
---

# Inconsistent pragma versions across source files

**Rule:** `pragma` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/pragma|pragma]]

Different pragma solidity version constraints across the project's source files make the effective compiler set ambiguous and complicate builds and audits.

## Recommendation
Standardize on a single pragma version (or a single

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/pragma]]
- Tested by fixtures: `fixtures/detectors/pragma/`
- Source: `src/velvet/detectors/pragma.py` (class `Pragma`)

## Related detectors (same category)
_(no siblings in this category)_
