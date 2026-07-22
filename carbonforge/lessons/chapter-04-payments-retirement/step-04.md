# Chapter 4, Step 4: Random Numbers for Verification

Let's add a pseudo-random verification mechanism for retirements.

## Your Mission
Add a function `verifyRetirement(uint _creditId) public view returns (bool)` that:
- Generates a hash from `block.timestamp` and `_creditId`
- Returns `true` if `rand % 100 < 95` (95% verification rate)

## Concepts
- `keccak256` for pseudo-randomness
- `block.timestamp` as entropy source
- NOT cryptographically secure (for demo only)

## Example
```solidity
function random() public view returns (uint) {
    return uint(keccak256(abi.encodePacked(block.timestamp)));
}
```
