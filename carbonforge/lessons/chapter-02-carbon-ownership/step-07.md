# Chapter 2, Step 7: Handling Multiple Return Values

Sometimes functions return multiple values. Let's learn how to handle them.

## Your Mission
Add a function `getCreditDetails(uint _id) public view returns (uint, uint, string memory, uint)` that returns all fields of a CarbonCredit.

## Concepts
- Multiple return values: `returns (uint, string memory)`
- Tuple assignment: `(a, b) = func()`

## Example
```solidity
function multipleReturns() internal returns(uint a, uint b, uint c) {
    return (1, 2, 3);
}
```
