---
rule: gelato-unprotected-randomness
class: GelatoUnprotectedRandomness
impact: MEDIUM
confidence: MEDIUM
category: gelato
module: gelato_unprotected_randomness.py
tags: [detector, impact/medium, cat/gelato]
---

# Gelato VRF randomness request is unprotected

**Rule:** `gelato-unprotected-randomness` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** MEDIUM · **Category:** [[categories/gelato|gelato]]

A publicly reachable function calls Gelato VRF's _requestRandomness without any access-control restriction. Anyone can trigger paid randomness requests, draining the contract's VRF subscription funds or spamming requests to influence application logic.

## Recommendation
Restrict the requesting function to authorized callers (e.g.

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/gelato]]
- Tested by fixtures: `fixtures/detectors/gelato-unprotected-randomness/`
- Source: `src/velvet/detectors/gelato_unprotected_randomness.py` (class `GelatoUnprotectedRandomness`)

## Related detectors (same category)
_(no siblings in this category)_
