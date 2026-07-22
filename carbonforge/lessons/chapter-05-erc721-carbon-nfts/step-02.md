# Chapter 5, Step 2: The ERC721 Interface

Let's define the ERC-721 interface that our contract will implement.

## Your Mission
Create an interface `IERC721` with:
- `event Transfer(address indexed _from, address indexed _to, uint256 indexed _tokenId)`
- `event Approval(address indexed _owner, address indexed _approved, uint256 indexed _tokenId)`
- `function balanceOf(address _owner) external view returns (uint256)`
- `function ownerOf(uint256 _tokenId) external view returns (address)`
- `function transferFrom(address _from, address _to, uint256 _tokenId) external`
- `function approve(address _approved, uint256 _tokenId) external`

## Concepts
- Interfaces define the contract "API"
- `indexed` = searchable in event logs
- `external` = can only be called from outside
