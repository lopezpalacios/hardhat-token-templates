---
rule: unprotected-upgrade
class: UnprotectedUpgrade
impact: HIGH
confidence: HIGH
category: unprotected
module: unprotected_upgrade.py
tags: [detector, impact/high, cat/unprotected]
---

# Unprotected upgradeable initializer on the logic contract

**Rule:** `unprotected-upgrade` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/unprotected|unprotected]]

An upgradeable logic contract exposes an initialize-style function that sets privileged state and can be called on the implementation contract itself: no constructor disables initializers, or a selfdestruct path becomes reachable after the takeover. Attackers can own the implementation directly and destroy it, bricking every proxy pointing to it.

## Recommendation
Add a constructor to the implementation that locks initializers

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/unprotected]]
- Tested by fixtures: `fixtures/detectors/unprotected-upgrade/`
- Source: `src/velvet/detectors/unprotected_upgrade.py` (class `UnprotectedUpgrade`)

## Related detectors (same category)
_(no siblings in this category)_
