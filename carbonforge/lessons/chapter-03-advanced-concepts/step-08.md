# Chapter 3, Step 8: Saving Gas With view Functions

`view` functions don't cost gas when called externally because they don't change state.

## Your Mission
Add a `view` function `getTotalTonnage() public view returns (uint)` that:
- Loops through all `carbonCredits`
- Sums up all `tonnage` values
- Returns the total

## Concepts
- `view` = read-only, free when external
- `for` loops in Solidity

## Example
```solidity
function getArray() external pure returns(uint[] memory) {
    uint[] memory values = new uint[](3);
    values[0] = 1;
    return values;
}
```
