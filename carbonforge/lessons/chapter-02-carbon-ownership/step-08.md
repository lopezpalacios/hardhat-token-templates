# Chapter 2, Step 8: If Statements

Let's add some conditional logic to our contract.

## Your Mission
Add a function `isHighTonnage(uint _id) public view returns (bool)` that returns `true` if the credit's tonnage is greater than 1000 tonnes.

## Concepts
- `if/else` statements in Solidity
- Comparison operators: `>`, `<`, `==`, `!=`

## Example
```solidity
function isAdult(uint _age) public pure returns (bool) {
    if (_age >= 18) {
        return true;
    } else {
        return false;
    }
}
```
