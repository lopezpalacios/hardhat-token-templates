---
rule: public-mappings-nested
class: PublicMappingsNested
impact: HIGH
confidence: HIGH
category: public
module: public_mappings_nested.py
tags: [detector, impact/high, cat/public]
---

# Public mapping with nested structures (solc < 0.5.0)

**Rule:** `public-mappings-nested` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** HIGH · **Category:** [[categories/public|public]]

Compilers prior to 0.5.0 generate broken getters for public mappings whose value contains a nested mapping or a struct holding a mapping: the getter returns incorrect values.

## Recommendation
Upgrade to Solidity >= 0.5.0; on old compilers drop the public keyword and write explicit getters returning the scalar fields.

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/public]]
- Tested by fixtures: `fixtures/detectors/public-mappings-nested/`
- Source: `src/velvet/detectors/public_mappings_nested.py` (class `PublicMappingsNested`)

## Related detectors (same category)
_(no siblings in this category)_
