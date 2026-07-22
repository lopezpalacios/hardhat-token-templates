# Chapter 2, Step 6: Storage vs. Memory

In Solidity, there are two places to store variables: **storage** (permanent) and **memory** (temporary).

## Your Mission
Add a function `getCarbonCredit(uint _id) public view returns (CarbonCredit memory)` that returns a copy of a carbon credit from storage.

## Concepts
- `memory` = temporary, function-scoped
- `storage` = permanent blockchain storage
- Structs returned from functions need `memory`

## Example
```solidity
function getPerson(uint _index) public view returns (Person memory) {
    return people[_index];
}
```
