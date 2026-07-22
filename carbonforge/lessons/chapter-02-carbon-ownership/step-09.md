# Chapter 2, Step 9: Transferring Carbon Credits

Carbon credits should be transferable between owners.

## Your Mission
Add a function `transferFrom(uint _fromCreditId, address _to)` that:
- Requires `msg.sender == carbonCreditToOwner[_fromCreditId]`
- Decrements `ownerCarbonCreditCount[msg.sender]`
- Increments `ownerCarbonCreditCount[_to]`
- Updates `carbonCreditToOwner[_fromCreditId] = _to`

## Concepts
- Transferring ownership on blockchain
- Updating multiple mappings atomically

## Example
```solidity
function transfer(address _to) public {
    require(msg.sender == owner);
    owner = _to;
}
```
