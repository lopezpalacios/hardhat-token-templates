# Chapter 2, Step 4: Inheritance — Ownable Contracts

Carbon credits are valuable. We need an **owner** who can perform admin actions.

## Your Mission
Create a new contract `Ownable` with:
- A state variable `address public owner`
- A constructor that sets `owner = msg.sender`
- A modifier `onlyOwner` that requires `msg.sender == owner`

Then make `CarbonCreditFactory` inherit from `Ownable`.

## Concepts
- `contract Child is Parent` = inheritance
- `constructor` = runs once at deployment
- `modifier` = reusable function wrapper

## Example
```solidity
contract Ownable {
    address public owner;
    constructor() { owner = msg.sender; }
    modifier onlyOwner() {
        require(msg.sender == owner);
        _;
    }
}
```
