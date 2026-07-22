# Chapter 2, Step 11: Chapter Review

Congratulations! You've built the ownership layer of your Carbon Credit Factory.

## What You Learned
- `mapping` for key-value storage
- `msg.sender` for caller identification
- `require` for validation
- `inheritance` with `is`
- `import` for external contracts
- `interface` for contract interaction
- `memory` vs `storage`
- `if` statements and multiple returns

## Your Mission
Write a complete `CarbonCreditFactory` that includes all concepts from this chapter. Make sure it compiles cleanly!

## Challenge
Add a `renounceOwnership()` function that sets `owner = address(0)` and can only be called by the current owner.
