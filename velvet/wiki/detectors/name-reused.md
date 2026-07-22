---
rule: name-reused
class: NameReused
impact: HIGH
confidence: HIGH
category: name
module: name_reused.py
tags: [detector, impact/high, cat/name]
---

# Contract name reused across source units

**Rule:** `name-reused` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/name|name]]

Two different contracts share the same name in the compilation unit. The wrong implementation can be referenced, deployed or verified against, and inheritance or tooling may silently resolve to the unintended contract.

## Recommendation
Rename one of the contracts so every contract name in the compilation unit is unique.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/name]]
- Tested by fixtures: `fixtures/detectors/name-reused/`
- Source: `src/velvet/detectors/name_reused.py` (class `NameReused`)

## Related detectors (same category)
_(no siblings in this category)_
