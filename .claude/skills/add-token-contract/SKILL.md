---
name: add-token-contract
description: Add a new token contract to this template repo following its conventions (contract + Ignition module + tests + README). Use when the user asks to "add an ERC-1155", "create a vesting token", "add a new CMTAT variant", etc.
---

# Add a new token contract

Every contract in this repo ships as a four-part unit. Never add a contract without all four.

## Steps

1. **Contract** — `contracts/<Name>.sol`. Solidity `^0.8.20`, OpenZeppelin v5 imports (named imports, custom errors, `Ownable(owner_)` style). For a CMTAT variant, do NOT write Solidity: add its import to `contracts/CMTATImports.sol` (e.g. `CMTATUpgradeable` from `cmtat/contracts/deployment/...`) so Hardhat compiles the artifact.
2. **Ignition module** — `ignition/modules/<Name>.ts`. Mirror the existing modules: `m.getParameter(...)` for every constructor arg with sensible defaults, `m.getAccount(0)` as default owner/admin. Add a keyed entry to `ignition/params.example.json`.
3. **Tests** — extend `test/tokens.test.ts` (or a new file in `test/`). Minimum: deploys with expected state, happy-path for each public mutator, access-control revert for each restricted function (`revertedWithCustomError`).
4. **Docs** — add a row to the README contracts table and a subsection under "The contracts" (constructor signature, function/access table, when to pick it).

## Verify

```bash
npx hardhat compile && npx hardhat test
```

Both must pass. If Slither is installed, run `npm run slither` and fix or justify any high/medium findings; CI blocks on high.
