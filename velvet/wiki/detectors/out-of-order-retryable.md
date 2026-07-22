---
rule: out-of-order-retryable
class: OutOfOrderRetryable
impact: MEDIUM
confidence: MEDIUM
category: out
module: out_of_order_retryable.py
tags: [detector, impact/medium, cat/out]
---

# Multiple retryable tickets assumed to execute in order

**Rule:** `out-of-order-retryable` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/out|out]]

A function creates two or more Arbitrum retryable tickets whose L2 effects have ordering dependencies. Retryable tickets are independent messages: each can fail, expire, or be redeemed out of order, so L2 logic that depends on their sequencing breaks.

## Recommendation
Never rely on retryable ticket ordering or success; bundle dependent steps into a single ticket or make each step independently safe.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/out]]
- Tested by fixtures: `fixtures/detectors/out-of-order-retryable/`
- Source: `src/velvet/detectors/out_of_order_retryable.py` (class `OutOfOrderRetryable`)

## Related detectors (same category)
_(no siblings in this category)_
