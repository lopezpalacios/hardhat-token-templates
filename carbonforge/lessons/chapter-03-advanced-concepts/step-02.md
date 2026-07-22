# Chapter 3, Step 2: Function Modifiers — Admin Controls

Carbon credits need strict controls. Only admins should be able to change the vintage year.

## Your Mission
Add a modifier `onlyAdmin` that checks `msg.sender == owner`.
Add a function `setVintageYear(uint _year) public onlyAdmin` that updates `vintageYear`.

## Concepts
- Modifiers can be stacked: `public onlyAdmin`
- `_` is where the modified function's code runs
