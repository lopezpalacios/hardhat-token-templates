---
rule: cyclomatic-complexity
class: CyclomaticComplexity
impact: INFORMATIONAL
confidence: HIGH
category: cyclomatic
module: cyclomatic_complexity.py
tags: [detector, impact/informational, cat/cyclomatic]
---

# High cyclomatic complexity

**Rule:** `cyclomatic-complexity` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/cyclomatic|cyclomatic]]

_No description in detector docs._

## Recommendation
Split the function into smaller subroutines; consider dispatch tables or libraries to flatten the branching.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/cyclomatic]]
- Tested by fixtures: `fixtures/detectors/cyclomatic-complexity/`
- Source: `src/velvet/detectors/cyclomatic_complexity.py` (class `CyclomaticComplexity`)

## Related detectors (same category)
_(no siblings in this category)_
