---
rule: weak-prng
class: WeakPrng
impact: HIGH
confidence: MEDIUM
category: weak
module: weak_prng.py
tags: [detector, impact/high, cat/weak]
---

# Weak pseudo-randomness from block variables

**Rule:** `weak-prng` · **Impact:** [[impact/HIGH|HIGH]] · **Confidence:** MEDIUM · **Category:** [[categories/weak|weak]]

Randomness derived from block variables (block.timestamp, blockhash, block.number, block.difficulty/prevrandao,

## Recommendation
Use a commit-reveal scheme or a verifiable randomness oracle

## Graph links
- Impact hub → [[impact/HIGH]]
- Category hub → [[categories/weak]]
- Tested by fixtures: `fixtures/detectors/weak-prng/`
- Source: `src/velvet/detectors/weak_prng.py` (class `WeakPrng`)

## Related detectors (same category)
_(no siblings in this category)_
