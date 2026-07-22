# Chapter 2, Step 3: Require — Preventing Double Minting

We don't want someone to mint infinite carbon credits. Let's add a restriction.

## Your Mission
Add a `require` statement at the top of `createRandomCarbonCredit` that:
- Checks `ownerCarbonCreditCount[msg.sender] == 0`
- If not, reverts with message "You already own a carbon credit"

## Concepts
- `require(condition, "message")` reverts the transaction if condition is false
- Used for access control and validation

## Example
```solidity
require(msg.sender == owner, "Not the owner");
```
