# Chapter 1, Step 6: Function Declarations

Time to make your factory actually DO something!

We need a function to create new carbon credits. This is the "mint" function.

## Your Mission
Create a **private** function `_createCarbonCredit` that:
- Takes parameters: `string memory _standard`, `uint _tonnage`, `uint _dna`
- Pushes a new `CarbonCredit` to the `carbonCredits` array

## Concepts
- `function` declarations
- `push()` adds to arrays
- Private functions start with `_`

## Example
```solidity
function _eatHamburgers(string memory _name, uint _amount) private {
    // do something
}
```
