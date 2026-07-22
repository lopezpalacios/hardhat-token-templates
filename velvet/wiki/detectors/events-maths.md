---
rule: events-maths
class: EventsMaths
impact: LOW
confidence: MEDIUM
category: events
module: events_maths.py
tags: [detector, impact/low, cat/events]
---

# Critical arithmetic parameter change emits no event

**Rule:** `events-maths` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/events|events]]

A function protected by an access-control modifier assigns a state variable that is involved in arithmetic elsewhere

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/events]]
- Tested by fixtures: `fixtures/detectors/events-maths/`
- Source: `src/velvet/detectors/events_maths.py` (class `EventsMaths`)

## Related detectors (same category)
- [[detectors/events-access|events-access]]
