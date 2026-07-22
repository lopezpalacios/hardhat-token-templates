# Chapter 6, Step 3: Calling Contract Functions

Let's call our contract functions from JavaScript.

## Your Mission
Write JavaScript that:
1. Calls `createRandomCarbonCredit("VCS", 1000)` when a button is clicked
2. Handles the transaction receipt
3. Shows a loading state

## Concepts
- `contract.methods.methodName().send()` for state-changing calls
- `from` = the user's address
- `gas` = maximum gas to spend
- Promises for async handling

## Example
```javascript
contract.methods.createRandomCarbonCredit("VCS", 1000)
    .send({ from: userAddress, gas: 300000 })
    .then(function(receipt) {
        console.log("Transaction confirmed:", receipt);
    });
```
