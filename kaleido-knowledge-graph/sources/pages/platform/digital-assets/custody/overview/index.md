---
title: "Custody"
source: https://docs.kaleido.io/platform/digital-assets/custody/overview
scraped_at: 2026-07-23T15:53:37.657Z
---

# Custody

Custody in the Kaleido platform allows you to manage digital asset holdings through a curated API covering asset definitions, wallet identities, accounts, operations, and transfers, including omnibus wallet structures for managing pooled assets at scale.

The custody layer sits alongside the tokenization and automation capabilities of the platform. It supports a broad range of asset types — from EVM-based ERC-20 and ERC-721 tokens, to Bitcoin's native UTXO model, to Canton tokens and more bespoke ecosystems — unified under a consistent resource model and API.

## Key capabilities[​](./index.md#key-capabilities "Direct link to Key capabilities")

### Wallets[​](./index.md#wallets "Direct link to Wallets")

Manage individual wallets and their associated assets across multiple chains and signing backends.

You can learn more in the [Wallets documentation](../wallets/index.md).

### Omnibus wallets[​](./index.md#omnibus-wallets "Direct link to Omnibus wallets")

Pool assets from many participants into a single on-chain address, tracking individual balances off-chain for high-throughput custody operations.

You can learn more in the [Omnibus wallets documentation](../omnibuswallets/index.md).

### Sweeping[​](./index.md#sweeping "Direct link to Sweeping")

Automate the consolidation of assets from deposit addresses into pooled or custodied wallets.

You can learn more in the [Sweeping documentation](../sweeping/index.md).

### Situation detection[​](./index.md#situation-detection "Direct link to Situation detection")

Detect complex multi-step conditions across on-chain and off-chain data — bridging, multi-party workflows, and on-chain/off-chain data coordination.

You can learn more in the [Situation detection documentation](../situationdetection/index.md).
