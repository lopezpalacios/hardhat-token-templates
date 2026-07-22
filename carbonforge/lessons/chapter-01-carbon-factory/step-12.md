# Chapter 1, Step 12: Putting It All Together

Let's make sure our `_createCarbonCredit` properly captures the ID of the newly minted credit.

## Your Mission
Inside `_createCarbonCredit`, store `carbonCredits.length - 1` in a `uint id` before emitting the event.

## Concepts
- `array.push()` returns the new length
- First item has index 0, so `length - 1` is the last index

## Example
```solidity
uint id = zombies.push(Zombie(_name, _dna)) - 1;
```
