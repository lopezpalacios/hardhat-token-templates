# Chapter 3, Step 4: Gas Optimization — Struct Packing

Storing data on Ethereum costs **gas**. We can save money by packing our structs.

## Your Mission
Rewrite `CarbonCredit` struct to use smaller uints where possible:
- `vintage` as `uint16` (year fits in 16 bits)
- `tonnage` as `uint32` (tonnage fits in 32 bits)
- `standard` as `string` (unchanged)
- `dna` as `uint` (unchanged)

## Concepts
- Solidity packs adjacent small uints into single 256-bit slots
- `uint16`, `uint32` use less gas when clustered
