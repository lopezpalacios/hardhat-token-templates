# Chapter 1, Step 9: Keccak256 & Typecasting

Every carbon credit needs a unique DNA. We'll generate this using `keccak256`, Ethereum's built-in hash function.

## Your Mission
Create a **private view** function `_generateRandomDna` that:
- Takes `string memory _str`
- Returns a `uint`
- Uses `keccak256(abi.encodePacked(_str))` to generate a hash
- Returns the hash modulo `dnaModulus`

## Concepts
- `keccak256` = Ethereum's hash function
- `abi.encodePacked` packs arguments into bytes
- Typecasting with `uint()`

## Example
```solidity
uint rand = uint(keccak256(abi.encodePacked("aaaab")));
```
