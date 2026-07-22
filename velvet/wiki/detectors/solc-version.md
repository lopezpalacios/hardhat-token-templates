---
rule: solc-version
class: SolcVersion
impact: INFORMATIONAL
confidence: HIGH
category: solc
module: solc_version.py
tags: [detector, impact/informational, cat/solc]
---

# Pragma allows outdated or unpredictable solc versions

**Rule:** `solc-version` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/solc|solc]]

Pragma constraints permitting compiler versions below the recommended floor miss security fixes; overly complex compound constraints make the deployed compiler unpredictable.

## Recommendation
Pin or narrowly constrain to a recent solc (e.g.

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/solc]]
- _(no dedicated fixture directory)_
- Source: `src/velvet/detectors/solc_version.py` (class `SolcVersion`)

## Related detectors (same category)
_(no siblings in this category)_
