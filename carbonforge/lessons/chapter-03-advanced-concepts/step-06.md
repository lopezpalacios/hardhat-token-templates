# Chapter 3, Step 6: Passing Structs as Arguments

You can pass a storage pointer to a struct as an argument. This is useful for moving structs between functions.

## Your Mission
Add a function `_updateTonnage(CarbonCredit storage _credit, uint _newTonnage) internal` that updates the tonnage of a credit.

## Concepts
- `storage` pointer = reference to existing blockchain data
- `internal` = like private but accessible to inheriting contracts

## Example
```solidity
function _doStuff(Zombie storage _zombie) internal {
    _zombie.name = "New Name";
}
```
