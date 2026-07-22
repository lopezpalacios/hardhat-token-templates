# Chapter 5, Step 7: Preventing Overflows

Solidity <0.8.0 doesn't check for integer overflows. We need to protect against them.

## Your Mission
Create a `SafeMath` library with:
- `function add(uint256 a, uint256 b) internal pure returns (uint256)`
- `function sub(uint256 a, uint256 b) internal pure returns (uint256)`
- `function mul(uint256 a, uint256 b) internal pure returns (uint256)`

Each should use `require` to prevent overflow/underflow.

## Concepts
- Libraries = reusable code
- `internal` = can be inlined
- Overflow protection

## Example
```solidity
library SafeMath {
    function add(uint256 a, uint256 b) internal pure returns (uint256) {
        uint256 c = a + b;
        require(c >= a, "Overflow");
        return c;
    }
}
```
