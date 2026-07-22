---
rule: mapping-deletion
class: MappingDeletion
impact: MEDIUM
confidence: HIGH
category: mapping
module: mapping_deletion.py
tags: [detector, impact/medium, cat/mapping]
---

# Deletion on a struct containing a mapping

**Rule:** `mapping-deletion` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/mapping|mapping]]

_No description in detector docs._

## Recommendation
Use a boolean active flag to disable records, or track keys separately and delete mapping entries explicitly.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/mapping]]
- Tested by fixtures: `fixtures/detectors/mapping-deletion/`
- Source: `src/velvet/detectors/mapping_deletion.py` (class `MappingDeletion`)

## Related detectors (same category)
_(no siblings in this category)_
