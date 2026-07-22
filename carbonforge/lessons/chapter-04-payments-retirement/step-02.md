# Chapter 4, Step 2: Withdrawals

The ETH sent to retire credits needs to go somewhere. Let's add a withdrawal function for the owner.

## Your Mission
Add a function `withdraw() external onlyOwner` that:
- Creates an `address payable _owner`
- Transfers `address(this).balance` to `_owner`

## Concepts
- `address(this).balance` = contract's ETH balance
- `transfer()` sends ETH
- `payable` address type for receiving ETH

## Example
```solidity
function withdraw() external onlyOwner {
    address payable _owner = payable(owner);
    _owner.transfer(address(this).balance);
}
```
