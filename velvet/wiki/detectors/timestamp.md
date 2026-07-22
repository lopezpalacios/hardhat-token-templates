---
rule: timestamp
class: Timestamp
impact: LOW
confidence: MEDIUM
category: timestamp
module: timestamp.py
tags: [detector, impact/low, cat/timestamp]
---

# Dangerous usage of block.timestamp

**Rule:** `timestamp` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/timestamp|timestamp]]

block.timestamp can be nudged by validators within a small window; using it in comparisons or arithmetic that gates

## Recommendation
Avoid tight timestamp dependencies; tolerate ~15s drift; never use timestamps as randomness.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/timestamp]]
- Tested by fixtures: `fixtures/detectors/timestamp/`
- Source: `src/velvet/detectors/timestamp.py` (class `Timestamp`)

## Related detectors (same category)
_(no siblings in this category)_
