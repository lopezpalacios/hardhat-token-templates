---
title: "Recipes"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/intro
scraped_at: 2026-07-23T15:54:43.832Z
---

# Recipes

Recipes are practical guides for assembling Kaleido platform capabilities into common solution patterns. They focus on how services such as connectors, key manager, asset manager, workflow engine, and event streams work together to support digital asset and Web3 application workflows.

Use these recipes after you have a working platform environment and want to apply the platform to a specific use case. If you are new to the platform, start with [Platform setup](../../platform-setup/intro-and-concepts/index.md) and the [Getting started guide](../../getting-started/intro/index.md) before following a recipe that assumes deployed contracts, configured connectors, keys, or asset manager resources.

Most recipes are organized to help you decide whether the pattern fits before you follow the implementation steps:

- **Good for** highlights use cases where the pattern applies.
- **Works well with** shows related platform capabilities and recipes.
- **Prerequisites & corequisites** lists the services, contracts, data, or configuration expected before you begin.
- **Consider alternatives if** calls out cases where another approach may be simpler.
- **Implementation notes**, **Preparation**, and **Usage** provide the design context and the steps to build the pattern.

## Recipe areas[​](./index.md#recipe-areas "Direct link to Recipe areas")

The Recipes section includes patterns for:

- [Asset indexing](../indexing/overview/index.md) to capture on-chain and off-chain data for balances, ownership, history, reporting, automation, and policy decisions.
- [EVM event streaming](../evm-streams/overview/index.md) to subscribe to smart contract events, token transfers, and transaction outcomes using the EVM connector's event stream infrastructure.
- [Asset modeling](../asset-modeling/index.md) to define how a token maps into asset manager records and wallet manager operations.
- [Delivery vs. payment](../dvp/overview/index.md) to coordinate atomic or supervised settlement flows across one or more ledgers and off-chain systems.
- [NFT minting](../nft-creation/index.md) and [non-transferable tokens](../non-transferable-tokens/index.md) to create tokenized assets with different ownership and transfer constraints.
- [EIP-712 signing](../eip-712-signing/index.md), [identity mapping](../identity-mapping/index.md), and [policy rules](../policy-rules/index.md) to connect user identity, structured approvals, and policy enforcement.
- [Document pinning](../document-pinning/index.md) and [activity handling](../activity-handling/index.md) to anchor records, correlate events, and trigger actions in longer-running business processes.
- [Upgradeable smart contracts](../upgradeable-smart-contracts/uups/index.md) to plan contract lifecycle changes using proxy-based upgrade patterns.
- [Omnibus wallets](../omnibus-wallets/index.md) for pooled custody models with off-chain customer accounting.
- [Hosted provider event handling](../hosted-provider-erc20-indexer/index.md) when built-in workflow processing needs to be extended with custom provider services.
- [Querying historical balances](../querying-historical-balances/index.md) to retrieve point-in-time and range-based balance views from the asset manager data model.

Some areas contain several related pages. Start with the overview pages for asset indexing, EVM event streaming, and delivery vs. payment, then choose the variation that matches your token standard, event type, settlement model, or ledger topology.
