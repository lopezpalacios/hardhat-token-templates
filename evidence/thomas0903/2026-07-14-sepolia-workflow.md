# Evidence — @thomas0903 Sepolia workflow (2026-07-14)

Issue: [#6 — Demo workflow — @thomas0903](https://github.com/lopezpalacios/hardhat-token-templates/issues/6)

## Identities

- MetaMask/owner wallet: `0x8c7640fc5AdfFd57D4d24523A3566914444Af473`
- Dedicated Keychain-backed Hardhat deployer:
  `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`

The deployer key is injected from macOS Keychain at runtime and is not stored in
the repository.

## Local validation

- Node 22 LTS environment configured.
- `npx hardhat compile`: passed (80 Solidity files after a clean build).
- `npx hardhat test`: 9 passing.
- `npx tsc --noEmit`: passed.
- `npm run slither`: 0 high, 0 medium, 1 accepted informational finding.
- Draft PR [#9](https://github.com/lopezpalacios/hardhat-token-templates/pull/9):
  GitHub test and Slither checks both passed.
- Audit: [`docs/audit-thomas0903.md`](../../docs/audit-thomas0903.md).

## Shared Sepolia contracts

| Token | Address | Current @thomas0903 status |
|---|---|---|
| MTK | [`0xbeB8...fE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) | 10 MTK final balance; 1 MTK transferred to Marius |
| MNFT | [`0x4c66...B99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) | Token #1 owned; `tokenURI(1)` verified |
| CMTAT | [`0xb7B7...7201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) | 100 CMTAT final balance; 10 transferred to Marius |

The re-runnable assertion script is
[`scripts/verify-mints-thomas0903.ts`](../../scripts/verify-mints-thomas0903.ts).
Final successful output with Marius's deployer as recipient:

```text
holder: 0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36
MTK balance: 10.0
MNFT totalSupply: 5
MNFT holder balance: 1
CMTAT balance (0 decimals): 100
MNFT token 1: owner=0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36 tokenURI=ipfs://REPLACE_ME/1
recipient: 0xcBED6E8a9971baF761992cCC25f664875C1Ead52
recipient MTK balance: 10.0
recipient CMTAT balance (0 decimals): 100
All available @thomas0903 shared-token assertions passed.
```

Re-run at any time with:

```bash
npx ts-node scripts/verify-mints-thomas0903.ts \
  0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36 \
  0xcBED6E8a9971baF761992cCC25f664875C1Ead52
```

### Shared transaction evidence — complete

| Token | Action | Transaction |
|---|---|---|
| MTK | Administrator sent 10 MTK to Thomas | [`0x623eb6...5ddbd6`](https://sepolia.etherscan.io/tx/0x623eb656731a5ec5a7847e9e7dc4a267d5de4943f69127c37b7ec7dc8b5ddbd6) |
| MNFT | Administrator minted token #1 to Thomas | [`0xe335d6...bfacf5`](https://sepolia.etherscan.io/tx/0xe335d69367f1a3415f72796166ef18adc44e9eb04a6574c859c72a6102bfacf5) |
| CMTAT | Thomas minted 100 units to the deployer | [`0xa5e431...fe19ed`](https://sepolia.etherscan.io/tx/0xa5e4319c75bf22f64e24c86fc6d65378591e5cde902d8bd77aa920003bfe19ed) |
| MTK | Thomas transferred 1 MTK to Marius | [`0x6b72f6...6e479`](https://sepolia.etherscan.io/tx/0x6b72f6fa0be355baed62fbe0b7147c4719bb8bea3809125c3ef882e43966e479) |
| CMTAT | Thomas transferred 10 units to Marius | [`0xc01cdf...9a9b0`](https://sepolia.etherscan.io/tx/0xc01cdfb5c0d3423f08dd643e9a6fbf18f654bc6bf6c297f096d0200e5d99a9b0) |

### Negative access-control test — complete

[`scripts/negative-test-thomas0903.ts`](../../scripts/negative-test-thomas0903.ts)
uses `staticCall`, so the test reads live Sepolia state without broadcasting a
failed transaction or spending gas.

```text
Expected revert captured (read-only staticCall):
contract: 0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58
owner: 0x664644392ecd16D81c8af69D548c7870D4436930
caller: 0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36
error: OwnableUnauthorizedAccount(0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36)
```

## TokenThomas0903 — capped ERC-20

The issue-required file is `contracts/Token_thomas0903.sol`; the Solidity
contract uses the idiomatic CapWords identifier `TokenThomas0903`.

- Name/symbol: `Thomas Capped Token` / `TCT`
- Initial supply: `1,000,000 TCT`
- Permanent cap: `10,000,000 TCT`
- Owner and initial holder: `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`
- Contract: [`0x07c818767E30ECCe747b8ab3fFD066Fbfc418D6E`](https://sepolia.etherscan.io/address/0x07c818767E30ECCe747b8ab3fFD066Fbfc418D6E#code)
- Deployment transaction: [`0xabab5ef9...c8318e0`](https://sepolia.etherscan.io/tx/0xabab5ef97486e741b801d357271fdcd03946009db4f933c0a7fdcd256c8318e0)
- Deployment block: `11271203`
- Etherscan source verification: successful

Post-deployment reads confirmed bytecode, 18 decimals, owner, initial supply,
owner balance, and cap all match the parameter file.

## Earlier practice deployments

| Workflow | Contract | Address |
|---|---|---|
| Remix | ThomasToken / TMTK | [`0x1db2...bff2`](https://sepolia.etherscan.io/address/0x1db210A8A057b89be45f82F2CE7Ee3e2a24fbff2) |
| Remix | LlamaBulL / TMLB | [`0x9755...fc68`](https://sepolia.etherscan.io/address/0x9755a8D5cBf597E7AB16516c9E754d0d7d1Afc68) |
| Hardhat | ThomasMolinariToken / TAMTK | [`0x2916...721a`](https://sepolia.etherscan.io/address/0x29167D535a039d398e4f873A33B264d44779721a#code) |
| Hardhat | SwissGOAT NFT / SWGTNFT | [`0x24d8...aE01`](https://sepolia.etherscan.io/address/0x24d814B8F8D3E666050fF43948D7f0906033aE01#code) |

The workflow comparison is documented in
[`docs/remix-vs-hardhat-thomas0903.md`](../../docs/remix-vs-hardhat-thomas0903.md).

## A small extra: live cap meter

[`scripts/cap-meter-thomas0903.ts`](../../scripts/cap-meter-thomas0903.ts)
turns the capped-token twist into a live terminal dashboard. It reads Sepolia
state, asserts that supply is within the permanent cap, and displays the used
percentage plus remaining minting room.
