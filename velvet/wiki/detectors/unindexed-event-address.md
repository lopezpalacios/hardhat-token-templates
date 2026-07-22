---
rule: unindexed-event-address
class: UnindexedEventAddress
impact: INFORMATIONAL
confidence: HIGH
category: unindexed
module: unindexed_event_address.py
tags: [detector, impact/informational, cat/unindexed]
---

# Event with address parameters indexes none of them

**Rule:** `unindexed-event-address` · **Impact:** [[impact/INFORMATIONAL|INFORMATIONAL]] · **Confidence:** HIGH · **Category:** [[categories/unindexed|unindexed]]

An event declares at least one address-typed parameter but marks no parameter indexed; external tooling cannot filter the logs by sender/recipient through the block bloom filter.

## Recommendation
Mark up to three relevant parameters (typically the

## Graph links
- Impact hub → [[impact/INFORMATIONAL]]
- Category hub → [[categories/unindexed]]
- Tested by fixtures: `fixtures/detectors/unindexed-event-address/`
- Source: `src/velvet/detectors/unindexed_event_address.py` (class `UnindexedEventAddress`)

## Related detectors (same category)
_(no siblings in this category)_
