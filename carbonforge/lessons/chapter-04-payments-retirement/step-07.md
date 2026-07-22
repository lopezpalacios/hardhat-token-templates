# Chapter 4, Step 7: Recording Retirements

Now let's actually record each retirement in our registry.

## Your Mission
Update `retireCarbonCredit` to push a new `RetirementRecord` to `retirementRecords` before emitting the event.

## Concepts
- Combining multiple state changes atomically
- Event + storage for complete audit trail

## Example
```solidity
retirementRecords.push(RetirementRecord(_id, msg.sender, block.timestamp, msg.value));
```
