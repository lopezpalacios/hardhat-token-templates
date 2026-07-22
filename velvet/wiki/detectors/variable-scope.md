---
rule: variable-scope
class: VariableScope
impact: LOW
confidence: HIGH
category: variable
module: variable_scope.py
tags: [detector, impact/low, cat/variable]
---

# Local variable used before its declaration is executed

**Rule:** `variable-scope` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/variable|variable]]

A local variable is referenced on a path where its declaration statement has not run — declared later in the same block, or only inside a conditional/sibling scope; the

## Recommendation
Declare variables before first use; hoist declarations out of conditional scopes when the variable is used unconditionally.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/variable]]
- Tested by fixtures: `fixtures/detectors/variable-scope/`
- Source: `src/velvet/detectors/variable_scope.py` (class `VariableScope`)

## Related detectors (same category)
_(no siblings in this category)_
