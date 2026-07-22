---
rule: pyth-unchecked-publishtime
class: PythUncheckedPublishtime
impact: MEDIUM
confidence: HIGH
category: pyth
module: pyth_unchecked_publishtime.py
tags: [detector, impact/medium, cat/pyth]
---

# Pyth Unsafe price used without checking publishTime

**Rule:** `pyth-unchecked-publishtime` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/pyth|pyth]]

A price fetched through a Pyth *Unsafe getter (which does not

## Recommendation
Verify publishTime is recent (e.g. publishTime >=

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/pyth]]
- Tested by fixtures: `fixtures/detectors/pyth-unchecked-publishtime/`
- Source: `src/velvet/detectors/pyth_unchecked_publishtime.py` (class `PythUncheckedPublishtime`)

## Related detectors (same category)
- [[detectors/pyth-deprecated-functions|pyth-deprecated-functions]]
- [[detectors/pyth-unchecked-confidence|pyth-unchecked-confidence]]
