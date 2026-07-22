---
rule: pyth-unchecked-confidence
class: PythUncheckedConfidence
impact: MEDIUM
confidence: HIGH
category: pyth
module: pyth_unchecked_confidence.py
tags: [detector, impact/medium, cat/pyth]
---

# Pyth price used without checking the confidence interval

**Rule:** `pyth-unchecked-confidence` · **Impact:** [[impact/MEDIUM|MEDIUM]] · **Confidence:** HIGH · **Category:** [[categories/pyth|pyth]]

A Pyth price is consumed without validating its confidence

## Recommendation
Check the confidence interval against a maximum acceptable

## Graph links
- Impact hub → [[impact/MEDIUM]]
- Category hub → [[categories/pyth]]
- Tested by fixtures: `fixtures/detectors/pyth-unchecked-confidence/`
- Source: `src/velvet/detectors/pyth_unchecked_confidence.py` (class `PythUncheckedConfidence`)

## Related detectors (same category)
- [[detectors/pyth-deprecated-functions|pyth-deprecated-functions]]
- [[detectors/pyth-unchecked-publishtime|pyth-unchecked-publishtime]]
