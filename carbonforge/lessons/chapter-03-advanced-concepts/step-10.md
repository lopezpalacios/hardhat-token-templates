# Chapter 3, Step 10: Declaring Arrays in Memory

You can create temporary arrays in memory that don't persist to storage.

## Your Mission
Add a `pure` function `generateSampleDna() public pure returns (uint[3] memory)` that returns a fixed array `[1234567890123456, 9876543210987654, 5555555555555555]`.

## Concepts
- `pure` = doesn't read OR write state
- Fixed memory arrays: `uint[3] memory`
- `new` for dynamic memory arrays

## Example
```solidity
function getArray() external pure returns(uint[] memory) {
    uint[] memory values = new uint[](3);
    values[0] = 1;
    values[1] = 2;
    values[2] = 3;
    return values;
}
```
