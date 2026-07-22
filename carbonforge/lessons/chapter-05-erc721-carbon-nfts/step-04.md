# Chapter 5, Step 4: balanceOf and ownerOf

Let's implement the first two ERC-721 methods.

## Your Mission
Add:
- `function balanceOf(address _owner) external view returns (uint256)` → returns `ownerCarbonCreditCount[_owner]`
- `function ownerOf(uint256 _tokenId) external view returns (address)` → returns `carbonCreditToOwner[_tokenId]`

## Concepts
- `balanceOf` = how many tokens an address owns
- `ownerOf` = who owns a specific token
