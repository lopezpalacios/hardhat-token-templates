# Evidence — Sepolia deployment & verification (2026-07-15)

Deployer/admin (Token_sejmasijaric): `0xe993508070eb1ea74f88dbe5a99e6e2d5f1e6625` (used for the loyalty token deployment).

## Deployments (chain 11155111)

| Contract | Address |
|---|---|
| MyERC20 (MTK) | [`0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) |
| MyNFT (MNFT) | [`0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) |
| CMTATStandalone | [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) |
| Token_lopezpalacios (CAPT) | [`0x729C7F7205281666af557162F77Ca5E03d3c1469`](https://sepolia.etherscan.io/address/0x729C7F7205281666af557162F77Ca5E03d3c1469) |
| Token_sejmasijaric (LOY) | [`0x8EC4F68Da971b1B1787810ab62773C27741F9E57`](https://sepolia.etherscan.io/address/0x8EC4F68Da971b1B1787810ab62773C27741F9E57) |

Full Ignition journal: `ignition/deployments/chain-11155111/`.

## Deploy transactions

| Contract | Tx |
|---|---|
| Token_sejmasijaric | [`0x8b2fa1b9673e83edd05deae6ac3a22485d6f5f3738e93699c606b715bed42fe2`](https://sepolia.etherscan.io/tx/0x8b2fa1b9673e83edd05deae6ac3a22485d6f5f3738e93699c606b715bed42fe2) |

## Verification
- Contract source verified on Etherscan: https://sepolia.etherscan.io/address/0x8EC4F68Da971b1B1787810ab62773C27741F9E57#code

## On-chain assertions (quick checks)
- ERC-20 `balanceOf(deployer)` for `LOY` = initialSupply (1,000,000 LOY) ✓
- Contract code and ABI available on Etherscan ✓

## Test & CI status
- Local tests: `npx hardhat test` → 5 passing
- PR branch: `feat/loyalty-token-sejmasijaric` pushed; create PR at https://github.com/lopezpalacios/hardhat-token-templates/pull/new/feat/loyalty-token-sejmasijaric
- CI: GitHub Actions ran tests and Slither (see repository PR checks)

## Audit
- See `docs/audit-sejmasijaric.md` for Slither output and triage.




