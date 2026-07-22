# Chapter 6, Step 5: Displaying Carbon Credits

Let's build a UI to display all minted carbon credits.

## Your Mission
Write JavaScript that:
1. Fetches the total credit count
2. Loops through all credits
3. Displays them in a grid/card layout
4. Shows vintage, tonnage, standard, and DNA

## Concepts
- `contract.methods.methodName().call()` for view functions
- Async/await for sequential calls
- DOM manipulation for UI updates

## Example
```javascript
async function loadCredits() {
    const count = await contract.methods.getCarbonCreditCount().call();
    for (let i = 0; i < count; i++) {
        const credit = await contract.methods.carbonCredits(i).call();
        displayCredit(credit);
    }
}
```
