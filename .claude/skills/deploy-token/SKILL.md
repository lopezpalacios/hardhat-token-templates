---
name: deploy-token
description: Deploy one of the template tokens (ERC-20, NFT, or CMTAT) to a network with Hardhat Ignition. Use when the user says "deploy the ERC-20", "deploy CMTAT to sepolia", "launch the NFT collection", or similar.
---

# Deploy a token

## Steps

1. Confirm which contract and network. Modules: `ignition/modules/MyERC20.ts`, `MyNFT.ts`, `CMTATStandalone.ts`. Networks in `hardhat.config.ts`: `localhost`, `sepolia`, `mainnet`.
2. For non-local networks, verify `.env` has the RPC URL and `PRIVATE_KEY` set (never print them). For `localhost`, start `npx hardhat node` in the background first.
3. Gather constructor parameters from the user (name, symbol, supply/baseURI, and for CMTAT: admin, tokenId/ISIN, terms). Write them into a parameters JSON keyed by module name — copy `ignition/params.example.json` as the schema. Defaults exist for everything, but real deployments should not use defaults.
4. Run:
   ```bash
   npx hardhat ignition deploy ignition/modules/<Module>.ts \
     --network <net> --parameters <params.json> [--verify]
   ```
   Use `--verify` on public networks when `ETHERSCAN_API_KEY` is set.
5. Report the deployed address (also recorded under `ignition/deployments/<chainId>/deployed_addresses.json`).

## CMTAT-specific

- `mainnet` deploy of CMTAT = issuing a security token. Confirm with the user: admin address (should be a multisig), ISIN/tokenId, terms document URI + hash. Warn that decimals are fixed at 0 and the forwarder is irrevocable.
- Engines default to disabled. If the user needs KYC/whitelist, a RuleEngine must be deployed separately (https://github.com/CMTA/RuleEngine) and set via `setRuleEngine` post-deploy — this template does not include it.
- Post-deploy: remind that all roles (MINTER, PAUSER, ENFORCER…) sit on the admin; split them with `grantRole` before real use.

## Failure modes

- `Cannot read properties of undefined (reading 'fileExists')` → wrong Node version; use Node 22 LTS.
- Ignition "reconciliation failed" → previous partial deployment; either resume as suggested or delete `ignition/deployments/<chainId>` for a fresh start (only on testnets).
