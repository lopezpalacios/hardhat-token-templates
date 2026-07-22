# Chapter 6, Step 2: Event Listeners

The frontend needs to react when new carbon credits are minted.

## Your Mission
Write JavaScript that listens for the `NewCarbonCredit` event and logs the details.

## Concepts
- Events are the bridge between blockchain and frontend
- `contract.events.EventName()` listens for new events
- `event.watch()` or `event.subscribe()` for real-time updates

## Example
```javascript
contract.events.NewCarbonCredit({})
    .on('data', function(event) {
        console.log("New credit minted!", event.returnValues);
    });
```
