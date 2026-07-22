# Chapter 6, Step 1: Web3.js Setup

Your smart contract is ready. Now let's build the frontend!

## Your Mission
Write a JavaScript comment block showing how to:
1. Import Web3.js
2. Get the contract ABI
3. Create a contract instance
4. Set the contract address

## Concepts
- Web3.js = Ethereum JavaScript library
- ABI = Application Binary Interface (tells JS how to interact with contract)
- Contract address = where your contract lives on the blockchain

## Example
```javascript
var abi = [ /* ABI array from compiler */ ];
var CarbonCreditFactory = web3.eth.contract(abi);
var contract = CarbonCreditFactory.at("0x...");
```
