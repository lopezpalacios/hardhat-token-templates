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
| MTK | [`0xbeB8...fE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) | Pending administrator mint; balance `0` |
| MNFT | [`0x4c66...B99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) | Pending administrator mint; balance `0` |
| CMTAT | [`0xb7B7...7201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) | Pending `MINTER_ROLE`; balance `0` |

The re-runnable assertion script is
[`scripts/verify-mints-thomas0903.ts`](../../scripts/verify-mints-thomas0903.ts).
Before the administrator acts, it reports:

```text
holder: 0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36
MTK balance: 0.0
MNFT totalSupply: 1
MNFT holder balance: 0
CMTAT balance (0 decimals): 0
AssertionError: shared MTK has not been minted to the holder
```

After the shared assets and a collaborator recipient address are available, run:

```bash
npx ts-node scripts/verify-mints-thomas0903.ts \
  0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36 \
  <collaborator-address>
```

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
[`docs/remix-vs-hardhat.md`](../../docs/remix-vs-hardhat.md).

## Remaining administrator-dependent evidence

- Shared MTK mint and 1 MTK transfer transaction hashes.
- Shared MNFT mint transaction, ownership assertion, and token URI.
- CMTAT `MINTER_ROLE`, 100-unit mint, and 10-unit transfer transaction hashes.
- Final successful verifier output with the collaborator recipient address.
