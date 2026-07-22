---
rule: events-access
class: EventsAccess
impact: LOW
confidence: MEDIUM
category: events
module: events_access.py
tags: [detector, impact/low, cat/events]
---

# Critical access-control change emits no event

**Rule:** `events-access` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** MEDIUM · **Category:** [[categories/events|events]]

A function protected by an access-control modifier assigns a state variable used in access-control checks without emitting an event, making ownership/permission changes hard to track off-chain.

## Recommendation
_See detector docs._

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/events]]
- Tested by fixtures: `fixtures/detectors/events-access/`
- Source: `src/velvet/detectors/events_access.py` (class `EventsAccess`)

## Related detectors (same category)
- [[detectors/events-maths|events-maths]]
