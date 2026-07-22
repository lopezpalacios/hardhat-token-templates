# Chapter 1, Step 3: Math Operations

We need to make sure our certificate DNA is only 16 digits long. We'll use a modulus for this.

## Your Mission
Add a `uint` named `dnaModulus` and set it equal to `10 ** dnaDigits`.

## Concepts
- `**` is the exponent operator in Solidity
- `10 ** 16` equals 10,000,000,000,000,000

## Example
```solidity
uint x = 5 ** 2; // equals 25
```
