# Chapter 5, Step 8: Using SafeMath

Now let's apply SafeMath to our contract.

## Your Mission
Add `using SafeMath for uint256;` to the contract and replace all `++` and `--` operations with SafeMath `add` and `sub`.

## Concepts
- `using Library for Type` = attach library methods to type
- `ownerCarbonCreditCount[_to] = ownerCarbonCreditCount[_to].add(1)`

## Example
```solidity
using SafeMath for uint256;

ownerCarbonCreditCount[_to] = ownerCarbonCreditCount[_to].add(1);
```
