# Chapter 4, Step 1: Payable Functions

Time to make your carbon credits FIGHT... I mean, RETIRE! 

Retiring a carbon credit means permanently removing it from circulation. But retirement costs money — a small fee to prevent spam.

## Your Mission
Add a `payable` function `retireCarbonCredit(uint _creditId) public payable` that:
- Requires `msg.value >= 0.01 ether`
- Requires the caller owns the credit
- Emits a `CreditRetired(uint id, address retiree)` event

## Concepts
- `payable` = function can receive ETH
- `msg.value` = amount of ETH sent
- `ether` = unit of ETH

## Example
```solidity
function buySomething() public payable {
    require(msg.value >= 0.01 ether);
    // ...
}
```
