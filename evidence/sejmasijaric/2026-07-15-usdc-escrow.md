# Evidence — @sejmasijaric Circle USDC escrow (Sepolia)

Buyer: [`0x092E95E1c987fF29129Aa2De9AC086447147Ecd3`](https://sepolia.etherscan.io/address/0x092E95E1c987fF29129Aa2De9AC086447147Ecd3)

Circle USDC: [`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238)

## Local verification

- Escrow tests: `11 passing`
- Full repository tests: `41 passing`
- TypeScript: `npx tsc --noEmit` passed
- Slither was not installed locally; CI remains the static-analysis gate

## Sepolia deployment and demo

Escrow: [`0x9A5e5F24621B89Ba0950F95C932A560b47dc2632`](https://sepolia.etherscan.io/address/0x9A5e5F24621B89Ba0950F95C932A560b47dc2632)

The deployment transaction used the repository's older `.env` signer
`0xe993508070eb1ea74f88dbe5a99e6e2d5f1e6625`. The contract has no owner or
administrator, so the deployer receives no privileged authority. The live
escrow used the intended Keychain-backed buyer wallet.

| Step | Action | Transaction |
|---|---|---|
| Deploy | Deploy escrow configured for Circle Sepolia USDC | [`0x74bbbe…baac9b`](https://sepolia.etherscan.io/tx/0x74bbbe584220b6edbc9418620be5f37abf848d4aecd0f74f9836578a9fbaac9b) |
| Approve | Buyer approves 1 USDC | [`0x81b6fe…8c7577`](https://sepolia.etherscan.io/tx/0x81b6fe5fa18e923cd777033ab8b08b92b73de68e2f95d2308c6215cb4f8c7577) |
| Deposit | Fund escrow id `0` with 1 USDC | [`0xbcf3b3…b4c0f6`](https://sepolia.etherscan.io/tx/0xbcf3b3c73f2395c780890b21b18325977761a9a1c5f0eab87373cfcc31b4c0f6) |
| Release | Buyer releases escrow id `0` | [`0x5fd7a0…df44a`](https://sepolia.etherscan.io/tx/0x5fd7a013fa66add0bad86c3425e60d386b0ccf284b16123249871483eebdf44a) |

Demo roles and assertions:

- Buyer/arbiter: `0x092E95E1c987fF29129Aa2De9AC086447147Ecd3`
- Seller: `0xe993508070eb1ea74f88dbe5a99e6e2d5f1e6625`
- Amount: `1_000_000` base units = 1 USDC
- Final escrow status: `Released` (`1`)
- Seller balance after release: 1 USDC

Source verification is pending because `.env` still contains an Etherscan API
key placeholder.
