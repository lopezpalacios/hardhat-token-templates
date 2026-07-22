---
rule: cache-array-length
class: CacheArrayLength
impact: OPTIMIZATION
confidence: HIGH
category: cache
module: cache_array_length.py
tags: [detector, impact/optimization, cat/cache]
---

# Storage array length should be cached before the loop

**Rule:** `cache-array-length` · **Impact:** [[impact/OPTIMIZATION|OPTIMIZATION]] · **Confidence:** HIGH · **Category:** [[categories/cache|cache]]

A for loop's condition re-reads a storage array's .length on every iteration while the loop never changes that length. Each evaluation is an extra SLOAD; caching the length in a local saves gas per iteration.

## Recommendation
Cache the length before the loop (uint256 n = ids.length; for

## Graph links
- Impact hub → [[impact/OPTIMIZATION]]
- Category hub → [[categories/cache]]
- Tested by fixtures: `fixtures/detectors/cache-array-length/`
- Source: `src/velvet/detectors/cache_array_length.py` (class `CacheArrayLength`)

## Related detectors (same category)
_(no siblings in this category)_
