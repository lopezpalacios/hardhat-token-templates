# Chapter 5, Step 3: Multiple Inheritance

Our contract already inherits from `Ownable`. Now we need to also inherit from `IERC721`.

## Your Mission
Make `CarbonCreditFactory` inherit from both `Ownable` and `IERC721`.

## Concepts
- `contract Child is Parent1, Parent2` = multiple inheritance
- Solidity supports diamond inheritance

## Example
```solidity
contract SatoshiNakamoto is NickSzabo, HalFinney {
    // Omg, the secrets of the universe revealed!
}
```
