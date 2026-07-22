# Chapter 1, Step 5: Arrays — The Carbon Credit Database

Now that we have a `CarbonCredit` struct, we need a place to store all the certificates we mint.

An array is perfect for this — it's like a database table on the blockchain.

## Your Mission
Create a **public dynamic array** of `CarbonCredit` structs named `carbonCredits`.

## Concepts
- Dynamic arrays have no fixed size
- `public` arrays automatically get a getter function

## Example
```solidity
Person[] public people;
```
