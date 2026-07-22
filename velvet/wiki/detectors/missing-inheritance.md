---
rule: missing-inheritance
class: MissingInheritance
impact: INFORMATIONAL
confidence: HIGH
category: missing
module: missing_inheritance.py
tags: [detector, impact/informational, cat/missing]
---

# Contract implements an interface without inheriting it

**Rule:** `missing-inheritance` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/missing|missing]]

A contract defines all public/external members of some

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/missing]]
- Tested by fixtures: `fixtures/detectors/missing-inheritance/`
- Source: `src/velvet/detectors/missing_inheritance.py` (class `MissingInheritance`)

## Related detectors (same category)
- [[detectors/missing-zero-check|missing-zero-check]]
