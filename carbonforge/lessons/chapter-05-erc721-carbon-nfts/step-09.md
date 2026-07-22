# Chapter 5, Step 9: Commenting in Solidity

Good code needs good documentation. Let's add NatSpec comments.

## Your Mission
Add NatSpec comments to `balanceOf` and `ownerOf`:
- `@dev` = developer documentation
- `@param` = parameter description
- `@return` = return value description

## Concepts
- NatSpec = Ethereum's documentation standard
- Used by IDEs and documentation generators

## Example
```solidity
/// @dev Returns the number of tokens owned by an address
/// @param _owner The address to query
/// @return The number of tokens owned
function balanceOf(address _owner) external view returns (uint256) {
    return ownerCarbonCreditCount[_owner];
}
```
