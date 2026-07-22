# Chapter 4, Step 5: Overpayment Refunds

If someone sends too much ETH, we should refund the difference.

## Your Mission
Update `retireCarbonCredit` to:
- Store `uint fee = 0.01 ether`
- If `msg.value > fee`, refund `msg.value - fee` to `msg.sender`

## Concepts
- `msg.sender.transfer(amount)` for refunds
- Conditional logic in payable functions

## Example
```solidity
uint itemFee = 0.001 ether;
msg.sender.transfer(msg.value - itemFee);
```
