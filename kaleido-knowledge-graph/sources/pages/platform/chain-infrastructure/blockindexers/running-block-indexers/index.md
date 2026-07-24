---
title: "Running block indexers"
source: https://docs.kaleido.io/platform/chain-infrastructure/blockindexers/running-block-indexers
scraped_at: 2026-07-23T16:09:09.417Z
---

# Running block indexers

### Introduction[​](./index.md#introduction "Direct link to Introduction")

Block indexers subscribe to events on a blockchain network and on FireFly services. They index the events, blocks, and transactions to provide high-performance querying of blockchain activity. A Block indexer can be configured to connect to one of the following:

- An [EVM gateway](../../evmgateways/overview/index.md) in the same Besu stack
- A [Besu node](../../besunodes/running-nodes/index.md)
- A JSON/RPC endpoint, configured as an `http/https` URL that must be addressable from the Kaleido platform instance

The block indexer is provided with a UI component that allows users to view and browse the blockchain through a web browser.

### Block indexer APIs[​](./index.md#block-indexer-apis "Direct link to Block indexer APIs")

The block indexer provides an API to allow applications to query historic data from the blockchain. The following data is indexed and accessible through the APIs:

- Blocks
- Transactions
- Events
- Addresses

### ABI resolution[​](./index.md#abi-resolution "Direct link to ABI resolution")

When a block indexer is connected to **Contract Manager**, builds and ABIs registered there are synced into the indexer. Those ABIs drive decode paths when you ask the API for structured **transaction** or **event** payloads:

- **Transactions:** calldata is decoded into function names and arguments.
- **Events:** indexed topics and log data are decoded into event names and typed fields.

**Transactions**

Resolution prefers ABIs tied to the contract that defines the invoked function:

1. It looks up the function by four-byte selector for the **call target** (the `to` address).
2. For **proxy** contracts, it also tries the **implementation** address once the indexer has resolved proxy metadata for that transaction. Logic behind a proxy decodes with the implementation’s ABI.

If no ABI matches, the indexer falls back to **function selector matching** across known function ABIs.

For more information on how proxy standards are detected, how implementations are resolved at block height for transactions, and how live proxy metadata is loaded, see [Proxy contracts](../proxy-contracts/index.md).

**Events**

Event decode uses the same catalog of synced event definitions:

1. It looks up an event ABI for the **emitting contract** and **topic0** (the event signature hash).
2. If nothing matches for that address, it falls back to **topic0 matching** across known event ABIs.
