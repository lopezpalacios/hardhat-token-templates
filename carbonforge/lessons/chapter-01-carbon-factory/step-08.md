# Chapter 1, Step 8: Private vs Public Functions

Right now our `_createCarbonCredit` function is private, which is good — we don't want just anyone creating credits directly. But we need a public way to mint them.

## Your Mission
Create a **public** function `createRandomCarbonCredit` that:
- Takes `string memory _standard` and `uint _tonnage`
- Generates random DNA from `_standard`
- Calls `_createCarbonCredit` with the standard, tonnage, and DNA

## Concepts
- Public functions can be called by anyone
- Chaining private functions from public ones

## Example
```solidity
function createRandomZombie(string memory _name) public {
    uint randDna = _generateRandomDna(_name);
    _createZombie(_name, randDna);
}
```
