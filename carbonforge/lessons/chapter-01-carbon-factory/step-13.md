# Chapter 1, Step 13: Reference Types — Memory

In Solidity, `string` is a reference type. When passing strings to functions, we need to specify `memory`.

## Your Mission
Make sure all string parameters in your functions use `memory` keyword.

## Concepts
- `memory` = temporary, function-scoped storage
- `storage` = permanent blockchain storage
- Reference types (arrays, structs, strings) need `memory` in function params

## Example
```solidity
function eatHamburgers(string memory _name, uint _amount) public {
    // ...
}
```
