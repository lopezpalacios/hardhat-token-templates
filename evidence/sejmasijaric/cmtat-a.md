# CMTAT Group A — live Sepolia evidence

Date: 2026-07-16  
Contract: [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201)  
Deployer: [`0x092E95E1c987fF29129Aa2De9AC086447147Ecd3`](https://sepolia.etherscan.io/address/0x092E95E1c987fF29129Aa2De9AC086447147Ecd3)  
Recipients: `0x000000000000000000000000000000000000dEaD`, `0x000000000000000000000000000000000000bEEF`

The script verified `MINTER_ROLE`, `BURNER_ROLE`, `BURNER_FROM_ROLE`, and `EXTRA_INFORMATION_ROLE` with `hasRole` before sending the corresponding live transactions. CMTAT has 0 decimals, so all token amounts below are whole tokens.

## Results

| Feature | Function | What I did | Transaction | Result |
|---|---|---|---|---|
| Mint | `mint(address,uint256)` | Minted 100 to the deployer | [`0xbff787…1512f`](https://sepolia.etherscan.io/tx/0xbff787d016970ea4c33bcb8eeb25088214a38c635abd003ce5497280f701512f) | Deployer balance +100 and total supply +100 ✓ |
| Batch mint | `batchMint(address[],uint256[])` | Minted 11 to `…dEaD` and 13 to `…bEEF` in one transaction | [`0x3505cf…8baa0`](https://sepolia.etherscan.io/tx/0x3505cf68ef59f63c5cc35371b74d82e8dc55b8e070d3d1b27eb4ebe80b98baa0) | Both recipient deltas and total supply +24 asserted ✓ |
| Burn | `burn(address,uint256,bytes)` | Burned 7 from the deployer with `group-a:burn` data | [`0x65f743…ec441`](https://sepolia.etherscan.io/tx/0x65f7437b01d6ad5571e183a8cf671b86e085d5db313f2f966ca0e5f0ca4ec441) | Deployer balance -7 and total supply -7 ✓ |
| Batch burn | `batchBurn(address[],uint256[],bytes)` | Burned 3 from `…dEaD` and 4 from `…bEEF` in one transaction | [`0x638657…fdd5c`](https://sepolia.etherscan.io/tx/0x638657751d379f85e781fa2c004098fc3155b1a19874a21ae0234f20228fdd5c) | Both recipient deltas and total supply -7 asserted ✓ |
| Burn with allowance | `approve(address,uint256)` + `burnFrom(address,uint256)` | Approved the deployer for 5, then burned 5 from the deployer | [`approve 0x90559d…e719d`](https://sepolia.etherscan.io/tx/0x90559d5028804d3846a0138876b7af7d3f3760450d3e88006bc58d568afe719d), [`burnFrom 0x9ee0e5…4a8a2`](https://sepolia.etherscan.io/tx/0x9ee0e5d620ff485e93aad25c180ab1f3e4bfa864588452c27b7335259594a8a2) | Allowance moved 5 → 0; balance and supply each -5 ✓ |
| Atomic reissuance | `burnAndMint(address,address,uint256,uint256,bytes)` | Burned 6 from deployer and minted 8 to `…dEaD` atomically | [`0x8d14d1…e475`](https://sepolia.etherscan.io/tx/0x8d14d1774bd9305baa44daa539f4684a23feae82ce7b90da5f17649740f8e475) | Source -6, recipient +8, total supply +2 ✓ |
| Batch transfer | `batchTransfer(address[],uint256[])` | Transferred 2 to `…dEaD` and 3 to `…bEEF` in one transaction | [`0x4c5f67…5f15`](https://sepolia.etherscan.io/tx/0x4c5f678f7cc36f38c4e1382ac25eda12da218d730c2b162421d14b1d24785f15) | Deployer -5, recipients +2/+3, supply unchanged ✓ |
| Batch balance view | `batchBalanceOf(address[])` | Read deployer and both recipient balances together | N/A — view call | Returned 257, 18, 12 and supply 707; matched individual `balanceOf`/`totalSupply` calls ✓ |
| Unauthorized mint | `mint(address,uint256)` | Simulated the call from unprivileged `0x…0001` | N/A — `eth_call` | Captured `AccessControlUnauthorizedAccount` with `MINTER_ROLE` (`0x9f2df0…956a6`) ✓ |
| Unauthorized burn | `burn(address,uint256,bytes)` | Simulated the call from unprivileged `0x…0001` | N/A — `eth_call` | Captured `AccessControlUnauthorizedAccount` with `BURNER_ROLE` (`0x3c11d1…6a848`) ✓ |
| ISIN metadata | `setTokenId(string)` / `tokenId()` | Set test ISIN `CH0000000007`, read it back, then restored the original empty value | [`set 0x549acc…9193b`](https://sepolia.etherscan.io/tx/0x549acc2294901609d21309fd17ba212ffef19d8fa8afaa6b3ebb5bd875e9193b), [`restore 0xacf629…ebd20`](https://sepolia.etherscan.io/tx/0xacf6297bb6c2c4a744fabc5a0ed2b16d79c02ee886515d9f02a9c806a68ebd20) | Live readback matched, then original value was restored ✓ |
| Mutable identity | `setName(string)` / `setSymbol(string)` | On a local Sepolia fork, admin granted the deployer `DEFAULT_ADMIN_ROLE`; deployer set/read `CMTAT Group A Test` / `CMTA-A`, then restored `CMTA Token` / `CMTAT` | Local fork: set name `0x157835…324ed`; set symbol `0x8d6ddf…75f6c`; restore name `0x2ae830…2bead`; restore symbol `0x7934ad…7b469` | All changes and restorations asserted from the deployer wallet ✓ |
| Contract version | `version()` | Read the live contract version | N/A — view call | Returned `3.0.0` ✓ |

`setName` and `setSymbol` are restricted to `DEFAULT_ADMIN_ROLE` in CMTAT v3.0.0, not `EXTRA_INFORMATION_ROLE`. The deployer does not hold the admin role live, so these two calls were tested on an ephemeral fork to avoid granting a highly privileged role or modifying the shared live token identity.

## Final asserted state

| Account or value | Result |
|---|---:|
| Deployer balance | 257 |
| `0x…dEaD` balance | 18 |
| `0x…bEEF` balance | 12 |
| Total supply | 707 |
