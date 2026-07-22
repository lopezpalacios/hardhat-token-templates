# Chapter 5, Step 5: Transfer Logic

Now let's implement `transferFrom` and `approve`.

## Your Mission
Add:
- `mapping(uint256 => address) public creditApprovals`
- `function approve(address _approved, uint256 _tokenId) external`
  - Requires `msg.sender == carbonCreditToOwner[_tokenId]`
  - Sets `creditApprovals[_tokenId] = _approved`
  - Emits `Approval(msg.sender, _approved, _tokenId)`

## Concepts
- `approve` = allow someone else to transfer your token
- `creditApprovals` = registry of approved addresses
