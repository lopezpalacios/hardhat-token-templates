# Chapter 6, Step 4: MetaMask Integration

Users need a wallet to interact with your DApp. MetaMask is the most popular.

## Your Mission
Write JavaScript that:
1. Detects if MetaMask is installed
2. Requests account access
3. Shows the connected address
4. Handles network changes

## Concepts
- `window.ethereum` = MetaMask provider
- `eth_requestAccounts` = ask user to connect
- Chain IDs: 1 = Mainnet, 5 = Goerli, 1337 = Local

## Example
```javascript
if (typeof window.ethereum !== 'undefined') {
    console.log('MetaMask is installed!');
}
```
