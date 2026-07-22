# Chapter 2, Step 1: Mappings & Addresses

Carbon credits need owners. On Ethereum, every user has an **address**.

We need to track who owns which certificate. A `mapping` is perfect for this.

## Your Mission
Add to your contract:
- A `mapping` from `address` to `uint` named `ownerCarbonCreditCount`
- A `mapping` from `uint` to `address` named `carbonCreditToOwner`

## Concepts
- `address` = Ethereum account identifier
- `mapping` = key-value store (like a hash map)

## Example
```solidity
mapping (address => uint) public accountBalance;
```
