# Chapter 3, Step 7: More on Function Modifiers

Modifiers can take arguments! Let's create one that checks credit age.

## Your Mission
Add a modifier `olderThan(uint _years, uint _creditId)` that requires `block.timestamp - expiryTimestamp + (_years * 1 years) > 0`.

Actually, simpler: create `validCredit(uint _creditId)` that requires the credit is NOT expired.

## Concepts
- Modifiers with arguments
- Reusable validation logic

## Example
```solidity
modifier olderThan(uint _age, uint _userId) {
    require(age[_userId] >= _age);
    _;
}
```
