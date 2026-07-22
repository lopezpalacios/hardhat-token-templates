# Chapter 1, Step 4: Structs — Defining a Carbon Credit

A carbon credit isn't just a number. It has **structure**.

Each certificate needs:
- A `vintage` (year issued)
- A `tonnage` (tonnes of CO₂ offset)
- A `standard` (e.g., "VCS", "Gold Standard")
- A `dna` (a unique identifier)

## Your Mission
Create a `struct` named `CarbonCredit` with these four fields.

## Concepts
- `struct` = a custom data type with multiple properties

## Example
```solidity
struct Person {
    uint age;
    string name;
}
```
