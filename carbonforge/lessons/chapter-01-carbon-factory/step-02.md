# Chapter 1, Step 2: State Variables & Unsigned Integers

Great! Your factory exists. Now it needs some state.

Carbon credits have a **vintage** (the year they were issued) and a **tonnage** (how many tonnes of CO₂ they represent). We'll store these as state variables.

## Your Mission
Add two state variables to your contract:
- `vintageYear` (a `uint` set to `2026`)
- `dnaDigits` (a `uint` set to `16`) — this will control the uniqueness of each certificate

## Concepts
- State variables are permanently stored on the blockchain
- `uint` = unsigned integer (non-negative whole number)

## Example
```solidity
uint myUnsignedInteger = 100;
```
