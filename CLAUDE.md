# hardhat-token-templates

Hardhat v2 + TypeScript template repo for three token types: ERC-20 (OpenZeppelin), ERC-721 NFT (OpenZeppelin), CMTAT v3.0.0 security token (Swiss-compliant, from `github:CMTA/CMTAT`).

## Commands

- `npx hardhat compile` — compile (also generates typechain-types/)
- `npx hardhat test` — run all tests (must pass before any commit)
- `npm run slither` — static analysis (needs `pipx install slither-analyzer`); CI runs it anyway
- Deploy: `npx hardhat ignition deploy ignition/modules/<Module>.ts --network <net> [--verify] [--parameters ignition/params.example.json]`

## Constraints

- Node 22 LTS. Hardhat 2 breaks on Node 23+; typescript pinned to 5.6.x for ts-node compat.
- CMTAT is installed from GitHub (`cmtat@github:CMTA/CMTAT#v3.0.0`), NOT npm. Its contracts compile only because `contracts/CMTATImports.sol` imports `CMTATStandalone` — if you need another CMTAT deployment variant (Upgradeable, Allowlist, Debt…), add its import there first.
- CMTAT decimals must stay 0 (Swiss-law spec). Engines (`ruleEngine`, `snapshotEngine`, `documentEngine`) and forwarder default to address(0) = disabled.
- OpenZeppelin v5 idioms: `Ownable(owner_)` constructor arg, custom errors (`OwnableUnauthorizedAccount`) not revert strings.
- Solidity 0.8.28, optimizer 200 runs. Never commit `.env`; secrets come from `.env` (see `.env.example`).
- Every contract gets: an Ignition module in `ignition/modules/`, tests in `test/`, README section.

## Layout

- `contracts/` — MyERC20.sol, MyNFT.sol, CMTATImports.sol (compile shim, no logic)
- `ignition/modules/` — one deploy module per contract; defaults overridable via parameters JSON
- `test/tokens.test.ts` — all unit tests
- `.claude/skills/` — agent skills for common workflows (see README "Agentic skills")
