# Evidence — Sepolia deployment & first mints (2026-07-14)

Deployer/admin: `0x664644392ecd16D81c8af69D548c7870D4436930` (funded 0.181 SepETH via PoW faucet, tx `0xe3db46cc7a55ffbe25599a1f04dd2878f3974117a3341299e17d837a79f6dafa`).

## Deployments (chain 11155111)

| Contract | Address |
|---|---|
| MyERC20 (MTK) | [`0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) |
| MyNFT (MNFT) | [`0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) |
| CMTATStandalone | [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) |

Full Ignition journal: `ignition/deployments/chain-11155111/`.

## Mint transactions

| Token | Action | Tx |
|---|---|---|
| MTK | `mint(deployer, 50e18)` | [`0x6426ccef8c3339c7eae2d95e81287ccdc7a26e5d45f28a923b405ba25465f44e`](https://sepolia.etherscan.io/tx/0x6426ccef8c3339c7eae2d95e81287ccdc7a26e5d45f28a923b405ba25465f44e) |
| MNFT | `safeMint(deployer)` → token #0 | [`0x53c5a210828c1b3e539b0e9ff98664d8aa731ab40854b94206a9d9d99cd4f2d0`](https://sepolia.etherscan.io/tx/0x53c5a210828c1b3e539b0e9ff98664d8aa731ab40854b94206a9d9d99cd4f2d0) |
| CMTAT | `mint(deployer, 100)` | [`0x7fe924361bb57941b6028bbc97c7497b7163265435e920147bf912ed2d3f4789`](https://sepolia.etherscan.io/tx/0x7fe924361bb57941b6028bbc97c7497b7163265435e920147bf912ed2d3f4789) |

## On-chain assertions (run: `npx ts-node scripts/verify-mints.ts` or see script)

- ERC-20 `balanceOf(deployer)` = 1,000,050 MTK ✓ (1M initial + 50 minted)
- NFT `ownerOf(0)` = deployer ✓
- CMTAT `balanceOf(deployer)` = 100 (0 decimals per spec) ✓
- `name()`/`symbol()` correct on all three ✓

Reported on [issue #5](https://github.com/lopezpalacios/hardhat-token-templates/issues/5#issuecomment-4969069656).
