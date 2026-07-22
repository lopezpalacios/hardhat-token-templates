# Chapter 3, Step 9: Storage Is Expensive

Writing to storage costs ~20,000 gas per slot. We should minimize writes.

## Your Mission
Refactor `getTotalTonnage` to use a `memory` array copy instead of reading from storage repeatedly in the loop.

Actually, for this step, just add a comment explaining why we cache storage reads.

## Concepts
- Memory arrays are cheaper than storage reads
- Cache frequently accessed storage values
