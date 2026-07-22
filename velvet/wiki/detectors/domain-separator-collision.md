---
rule: domain-separator-collision
class: DomainSeparatorCollision
impact: MEDIUM
confidence: HIGH
category: domain
module: domain_separator_collision.py
tags: [detector, impact/medium, cat/domain]
---

# DOMAIN_SEPARATOR declaration collides with EIP-2612

**Rule:** `domain-separator-collision` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/domain|domain]]

An ERC-20 token meant to support permit declares (or

## Recommendation
Remove or rename any function that collides with EIP-2612's

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/domain]]
- Tested by fixtures: `fixtures/detectors/domain-separator-collision/`
- Source: `src/velvet/detectors/domain_separator_collision.py` (class `DomainSeparatorCollision`)

## Related detectors (same category)
_(no siblings in this category)_
