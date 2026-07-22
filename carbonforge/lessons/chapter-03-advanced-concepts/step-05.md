# Chapter 3, Step 5: Time Units — Vintage Expiry

Carbon credits can expire. We need to track when a certificate is no longer valid.

## Your Mission
Add:
- `uint public expiryTimestamp` set to `block.timestamp + 5 years`
- A function `isExpired(uint _creditId) public view returns (bool)` that returns `block.timestamp >= expiryTimestamp`

## Concepts
- `block.timestamp` = current block time (Unix timestamp)
- `days`, `years` = Solidity time units (1 years = 365 days)
- `view` functions don't cost gas when called externally
