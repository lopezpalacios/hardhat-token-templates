# Chapter 1, Step 10: More on Functions — Return Values

Let's make sure our functions properly return values. We already have `_generateRandomDna` returning a `uint`.

## Your Mission
Add a `view` function `getCarbonCreditCount() public view returns (uint)` that returns the length of `carbonCredits` array.

## Concepts
- `view` functions don't modify state
- `returns` specifies the return type

## Example
```solidity
function sayHello() public view returns (string memory) {
    return greeting;
}
```
