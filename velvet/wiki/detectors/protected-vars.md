---
rule: protected-vars
class: ProtectedVars
impact: HIGH
confidence: HIGH
category: protected
module: protected_vars.py
tags: [detector, impact/high, cat/protected]
---

# Protected state variable written without the documented guard

**Rule:** `protected-vars` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/protected|protected]]

A state variable is documented (via a machine-readable

## Recommendation
Add the documented access control to every function that writes the protected variable.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/protected]]
- Tested by fixtures: `fixtures/detectors/protected-vars/`
- Source: `src/velvet/detectors/protected_vars.py` (class `ProtectedVars`)

## Related detectors (same category)
_(no siblings in this category)_
