# Chapter 1, Step 11: Events

Events let your contract communicate with your app's frontend. When a carbon credit is minted, we want the UI to know about it!

## Your Mission
Declare an event `NewCarbonCredit(uint id, string standard, uint tonnage, uint dna)` and emit it inside `_createCarbonCredit`.

## Concepts
- `event` declarations
- `emit` fires events
- Frontend can listen for events

## Example
```solidity
event IntegersAdded(uint x, uint y, uint result);

function add(uint _x, uint _y) public {
    uint result = _x + _y;
    emit IntegersAdded(_x, _y, result);
}
```
