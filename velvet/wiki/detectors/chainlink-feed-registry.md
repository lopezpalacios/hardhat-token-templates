---
rule: chainlink-feed-registry
class: ChainlinkFeedRegistry
impact: LOW
confidence: HIGH
category: chainlink
module: chainlink_feed_registry.py
tags: [detector, impact/low, cat/chainlink]
---

# Chainlink Feed Registry is mainnet-only

**Rule:** `chainlink-feed-registry` · **Impact:** [[impact/LOW|LOW]] · **Confidence:** HIGH · **Category:** [[categories/chainlink|chainlink]]

The contract references or calls the Chainlink Feed Registry, which is deployed only on Ethereum mainnet. Code that depends on the registry reverts when deployed to any other chain or L2.

## Recommendation
Use chain-specific Chainlink aggregator addresses instead of the Feed Registry when deploying outside Ethereum mainnet.

## Graph links
- Impact hub → [[impact/LOW]]
- Category hub → [[categories/chainlink]]
- Tested by fixtures: `fixtures/detectors/chainlink-feed-registry/`
- Source: `src/velvet/detectors/chainlink_feed_registry.py` (class `ChainlinkFeedRegistry`)

## Related detectors (same category)
_(no siblings in this category)_
