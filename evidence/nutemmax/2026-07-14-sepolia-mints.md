# Sepolia mints — @nutemmax (2026-07-14)

Wallet: `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094`
Transfer recipient: `0x664644392ecd16D81c8af69D548c7870D4436930`

## Shared contracts

| Contract | Address |
|---|---|
| MyERC20 (MTK) | [`0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) |
| MyNFT (MNFT) | [`0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) |
| CMTATStandalone | [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) |

## Role/token grants

| Grant | Tx |
|---|---|
| CMTAT `MINTER_ROLE` | [`0xf81353728070d2630aa9de3cfb534d67ce6b912d583ef25c80e70945480a67ff`](https://sepolia.etherscan.io/tx/0xf81353728070d2630aa9de3cfb534d67ce6b912d583ef25c80e70945480a67ff) |
| 10 MTK | [`0x15a011226be4de39cbcc69472aa8a839c91e9e75b94883e7a1e274a90f1bdbcc`](https://sepolia.etherscan.io/tx/0x15a011226be4de39cbcc69472aa8a839c91e9e75b94883e7a1e274a90f1bdbcc) |
| NFT token #4 | [`0x6104a589a04bc6c6ebc961cf963d06a26fe81ab8b6c8978b8d32e503768a4b96`](https://sepolia.etherscan.io/tx/0x6104a589a04bc6c6ebc961cf963d06a26fe81ab8b6c8978b8d32e503768a4b96) |

## Actions

| Action | Tx |
|---|---|
| Transfer 1 MTK to collaborator | [`0x33b19f4d570ab873ab4c49d6452a7284fdcd3c3b5c043595d1f08de281fc48be`](https://sepolia.etherscan.io/tx/0x33b19f4d570ab873ab4c49d6452a7284fdcd3c3b5c043595d1f08de281fc48be) |
| Mint 100 CMTAT to self | [`0xc80bc6d6673294bcf6a4dd9c5e4ac10ccce9fbbfb4333787fc204e2985a9aad0`](https://sepolia.etherscan.io/tx/0xc80bc6d6673294bcf6a4dd9c5e4ac10ccce9fbbfb4333787fc204e2985a9aad0) |
| Transfer 10 CMTAT to collaborator | [`0x74ff2a57e7bb2fd7346a77fcac0749159e872ae59d51dd89057750a1310300c8`](https://sepolia.etherscan.io/tx/0x74ff2a57e7bb2fd7346a77fcac0749159e872ae59d51dd89057750a1310300c8) |

## Verification

Command:

```bash
npx ts-node scripts/verify-mints-nutemmax.ts
```

Output:

```text
holder: 0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094
MTK balance: 9.0
NFT #4 owner: 0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094
NFT #4 tokenURI: ipfs://REPLACE_ME/4
CMTAT balance: 90
All nutemmax mint assertions passed.
```

Negative test:

```text
Restricted ERC-20 mint revert: execution reverted with OwnableUnauthorizedAccount(address)
data: 0x118cdaa70000000000000000000000007d5a0cabccf994edb1b55fa1f156e67e8a34d094
```
