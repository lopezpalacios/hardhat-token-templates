# Chapter 4, Step 8: Chapter Review

You've built a complete carbon retirement system!

## What You Learned
- `payable` functions for receiving ETH
- `msg.value` for checking payments
- `withdraw()` for owner withdrawals
- Double-counting prevention with mappings
- Refund logic for overpayments
- Retirement registry for transparency
- Pseudo-random verification

## Final Challenge
Write a complete `retireCarbonCredit` function that:
1. Checks payment >= 0.01 ether
2. Verifies ownership
3. Prevents double-counting
4. Refunds overpayments
5. Records the retirement
6. Emits the event
