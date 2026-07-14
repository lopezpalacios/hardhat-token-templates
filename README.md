# hardhat-token-templates

Hardhat v2 + TypeScript template to compile, test, analyze (Slither) and deploy three token types:

| Contract | Standard | Source |
|---|---|---|
| `MyERC20` | ERC-20 (mintable, burnable) | OpenZeppelin v5 |
| `MyNFT` | ERC-721 (enumerable, base URI, owner mint) | OpenZeppelin v5 |
| `CMTATStandalone` | CMTAT v3.0.0 — Swiss-compliant security token | [CMTA/CMTAT](https://github.com/CMTA/CMTAT) |

## Quickstart

```bash
npm install
cp .env.example .env   # fill in RPC URLs, PRIVATE_KEY, ETHERSCAN_API_KEY
npx hardhat compile
npx hardhat test
```

Requires Node 22 LTS (Hardhat 2 does not support Node 23+).

## Deploy (Hardhat Ignition)

Local node:

```bash
npx hardhat node   # in another terminal
npx hardhat ignition deploy ignition/modules/MyERC20.ts --network localhost
npx hardhat ignition deploy ignition/modules/MyNFT.ts --network localhost
npx hardhat ignition deploy ignition/modules/CMTATStandalone.ts --network localhost
```

Sepolia (with verification):

```bash
npx hardhat ignition deploy ignition/modules/MyERC20.ts --network sepolia --verify
```

Override default constructor args with an Ignition parameters file:

```bash
npx hardhat ignition deploy ignition/modules/CMTATStandalone.ts \
  --network sepolia --parameters ignition/params.example.json
```

## CMTAT notes

- Deployed **standalone** (no proxy). For upgradeable deployments use `CMTATUpgradeable` / `CMTATUpgradeableUUPS` from the same package.
- `decimals` is fixed at `0` per CMTAT spec (Swiss-law compliance).
- Engines (`ruleEngine`, `snapshotEngine`, `documentEngine`) default to `address(0)` = disabled; wire them post-deploy or via parameters.
- Admin gets `DEFAULT_ADMIN_ROLE` and all module roles (minter, burner, pauser, enforcer…).

## Static analysis (Slither)

CI runs [Slither](https://github.com/crytic/slither) on every push/PR (`.github/workflows/ci.yml`, fails on high-severity findings). Locally:

```bash
pipx install slither-analyzer   # or: pip3 install slither-analyzer
npm run slither
```

Config in `slither.config.json` (dependencies and tests excluded).

## Scripts

```bash
npm test           # hardhat test
npm run compile    # hardhat compile
npm run slither    # slither . (needs local install)
```

## License

MIT (template code). CMTAT itself is MPL-2.0, OpenZeppelin MIT.
