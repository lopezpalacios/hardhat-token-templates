---
title: "Canton contract indexing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/indexing/canton-indexing
scraped_at: 2026-07-23T15:54:42.079Z
---

# Canton contract indexing

This guide shows how to build a custom **indexer** that subscribes to Canton contract events from the Canton connector and projects them into the Kaleido Asset Manager as fragments, transfers, addresses, assets, and pools — giving your application a queryable, cross-chain view of token balances, deposits, transfers, and any other contract state you care about.

This is the Canton-specific implementation of the platform's [Asset indexing recipe](../overview/index.md). It is built on the same [connector architecture](../../../../web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) as every other FireFly v2 connector — an event stream drives a workflow-engine event processor, which writes into the Asset Manager.

> Prerequisites: Complete the [Canton connector](../../../../web3-middleware/firefly-v2-connectors/canton/index.md) guide first.

## How indexing works[​](./index.md#how-indexing-works "Direct link to How indexing works")

A Canton indexer is a small TypeScript program that runs inside the Workflow Engine (WFE). It is made of two parts:

1. Stream — a WFE `event_stream` that wires the Canton connector's `cantonContractEvents` event source to your event processor. The stream is filtered by `templateIds` or `interfaceIds` so only the contracts you care about reach your code.
2. Event processor — your handler class that consumes `created`, `archived`, and `exercised` events in batches and produces Asset Manager entities via `bulkUpsert`.

[![Assets indexing](../../../../../../assets/docs.kaleido.io/platform/assets/images/asset-indexing-0d7ddd8aefd30422919fef474cf0794a.png)](https://docs.kaleido.io/platform/assets/files/asset-indexing-0d7ddd8aefd30422919fef474cf0794a.png/)

The connector emits structured `CantonContractEvent` objects with:

- `eventType` (`created` / `archived` / `exercised`), `contractId`, `templateId`, `entityName`, `arguments`
- `interfaceViews` — decoded interface data when the stream subscribes by `interfaceIds`
- `transactionId`, `offset`, `synchronizerId`, `signatories`, `observers`

Your handlers inspect those fields and emit whatever entities are meaningful to your application.

## Model mappings: Canton → Asset Manager[​](./index.md#model-mappings-canton--asset-manager "Direct link to Model mappings: Canton → Asset Manager")

A Canton indexer translates DAML ledger concepts into the Asset Manager's generic address/asset/pool/fragment/transfer model. The table below summarizes the mappings used by the sample indexers — follow the same conventions in your own handlers so that balances, transfers, and UTXO queries work consistently across connectors.

### Common mappings for all DAML templates[​](./index.md#common-mappings-for-all-daml-templates "Direct link to Common mappings for all DAML templates")

| Canton concept | Asset Manager entity |
| --- | --- |
| Party (e.g. `alice::1220abc...`) | `Address` (lowercased via `normalizeAddr`) |
| TemplateId + issuer | `Asset` with `labels.templateId` and `labels.issuer` |
| Contract instance | `Fragment` (keyed by `contractId`) |
| Contract creation | `Transfer` (balance-add) |
| Contract archive / consuming exercise | `Transfer` (balance-subtract) |
| Active contract | `Fragment.labels.spent = "false"` |
| Archived contract | `Fragment.labels.spent = "true"` |
| `transactionId` | `Transfer.transactionHash` |
| `contractId`, `templateId`, `transactionId`, `offset`, `effectiveAt`, `entityName`, `moduleName`, `arguments`, `signatories`, `observers` | `Fragment.info` (via `contractInfoBlock`) |

### CIP-56 specific mappings[​](./index.md#cip-56-specific-mappings "Direct link to CIP-56 specific mappings")

| Canton concept | Asset Manager entity |
| --- | --- |
| Holding | `Fragment` with `labels.type = "holding"` |
| Holding amount (Daml Decimal) | `Fragment.value` (scaled to integer base units × 10^10) |
| Holding owner | `Fragment.address` + `Address` (with role `owner`) |
| Holding lock | `Fragment.labels.locked = "true"` (when locked) |
| TransferInstruction | `Fragment` with `labels.type = "transfer_instruction"` |
| TransferInstruction sender / receiver | `Fragment.labels.sender` / `Fragment.labels.receiver` |
| InstrumentId (`admin` / `id`) | `Asset` with `labels.instrumentId` and `labels.admin` |
| InstrumentId (`admin` / `id`) | `Pool` (keyed by `${issuer}/${instrumentId}`) |
| Holding created (mint) | `Transfer` with `labels.type = "holding_created"` |
| Holding created (via TI acceptance) | `Transfer` with `labels.type = "transfer"`, `labels.direction = "receive"` |
| Holding archived (burn) | `Transfer` with `labels.type = "holding_archived"` |
| Holding archived (via TI acceptance) | `Transfer` with `labels.type = "transfer"`, `labels.direction = "send"` |
| Allocation | `Fragment` with `Fragment.labels.type = "allocation"` |

> Similar to how ERC-20 tokens are handled, with an ERC-20 contract address associated to a single pool which is in turn associated to a single asset, with Canton CIP-56 token standard, an InstrumentId (which consists of the token's admin party and the token symbol) is associated to a single pool which is in turn associated to a single asset.

General conventions:

- Addresses are lowercased — the Asset Manager lowercases all addresses, so every party id must go through `normalizeAddr` before it is used as a `Fragment.address`, `Transfer.from`/`to`, or pool/address key.
- Fragments — one per Canton contract, identified by `contractId`. Balances are derived from the sum of unspent fragments (`labels.spent = "false"`) for an address and asset.
- Pools scope transfers — every `Transfer` must reference a pool (`parent.ref = '${issuer}/${instrumentId}'`), so queries can filter by token.
- Labels drive queries — always set `chain: 'canton'`, `standard`, `type` (e.g. `holding`, `transfer_instruction`), and `spent` on every fragment via the `baseLabels(standard, type)` helper.

See [`CantonCIP56Indexer`, `normalizeAddr`, `shortPartyName`, `contractInfoBlock`, and `baseLabels`](https://github.com/kaleido-io/kaleido-sdk-typescript) in the SDK for the reference implementation.

## Sample indexer implementation[​](./index.md#sample-indexer-implementation "Direct link to Sample indexer implementation")

Ready-to-use indexer samples live in the Kaleido TypeScript SDK:

- [`@kaleido-io/workflow-engine-sdk`](https://github.com/kaleido-io/kaleido-sdk-typescript) — SDK for building WFE handlers, event sources, and event processors

Samples extend a shared `CantonCIP56Indexer` that provides the two-pass batch pipeline (owner cache warming + dispatch), archive handling, address deduplication, and `bulkUpsert` orchestration — so your subclass only declares an ordered list of `EventHandler`s for the templates/interfaces you care about.

### Deploying the stream[​](./index.md#deploying-the-stream "Direct link to Deploying the stream")

Streams are deployed with the Kaleido connector-toolkit CLI. From the provider package that registers your handler:

```
npm run create-stream -- ./stream.ts
```

The command reads the Canton connector service ID from your provider config and creates the `event_stream` on the WFE. Once the stream is running, the indexer starts receiving batches of events from the configured offset (default: `0` — full history).

## CIP-56 token standard indexing[​](./index.md#cip-56-token-standard-indexing "Direct link to CIP-56 token standard indexing")

[CIP-56 (Canton Network Token Standard)](https://github.com/hyperledger-labs/splice/blob/main/token-standard/) defines standard Daml interfaces for tokenized assets: `Holding`, `TransferInstruction`, `Allocation`, and others. These interfaces provide a stable, implementation-agnostic contract surface that any compliant asset registry exposes — regardless of its internal template structure.

### Interface-based subscriptions[​](./index.md#interface-based-subscriptions "Direct link to Interface-based subscriptions")

The event stream's `interfaceIds` filter (mentioned in [How indexing works](./index.md#how-indexing-works)) is the key integration point. When a stream subscribes by `interfaceIds` rather than `templateIds`, the connector delivers `interfaceViews` — decoded interface data matching the standard's schema. This means a single indexer can process tokens from any CIP-56-compliant registry without knowing each registry's internal template names.

CIP-56 defines standard choices on its interfaces so that wallets can parse transaction history in an implementation-agnostic way using interface filters on the Ledger API transaction tree stream. The indexer's `exercised` event handler can use these standard choice names to detect transfers, allocations, and settlements without registry-specific logic.
