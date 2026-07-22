# Chapter 5, Step 6: transferFrom

Now implement the actual transfer logic.

## Your Mission
Add `transferFrom(address _from, address _to, uint256 _tokenId) external` that:
- Requires `carbonCreditToOwner[_tokenId] == _from`
- Requires `msg.sender == _from || msg.sender == creditApprovals[_tokenId]`
- Decrements `ownerCarbonCreditCount[_from]`
- Increments `ownerCarbonCreditCount[_to]`
- Updates `carbonCreditToOwner[_tokenId] = _to`
- Deletes `creditApprovals[_tokenId]`
- Emits `Transfer(_from, _to, _tokenId)`

## Concepts
- Atomic ownership transfer
- Clearing approvals after transfer
- Event emission for frontend tracking
