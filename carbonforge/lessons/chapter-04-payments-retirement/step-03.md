# Chapter 4, Step 3: Preventing Double-Counting

The biggest risk in carbon markets is **double-counting** — using the same credit twice.

## Your Mission
Add a `mapping(uint => bool) public retiredCredits` and update `retireCarbonCredit` to:
- Check `!retiredCredits[_creditId]`
- Set `retiredCredits[_creditId] = true`
- Revert with "Already retired" if already used

## Concepts
- Boolean mappings for state tracking
- Preventing replay attacks
- Atomic operations

## Example
```solidity
mapping(uint => bool) public usedCredits;

function useCredit(uint _id) public {
    require(!usedCredits[_id], "Already used");
    usedCredits[_id] = true;
}
```
