---
title: "Building blocks"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows
scraped_at: 2026-07-23T16:10:30.129Z
---

Connector flows encapsulate the work required to execute a blockchain operation. Getting a transaction on-chain involves many steps: validating inputs, resolving signing keys, managing sequencing (like nonces), building payloads, signing, submitting, and tracking confirmations. A connector flow orchestrates all of this as a series of stages that a transaction moves through until completion.

A connector flow defines the typical sequence of stages a transaction moves through in the normal case: validation, key resolution, nonce assignment, signing, submission, and confirmation tracking. But blockchains are not always predictable. Transactions can get stuck, gas prices can spike, and chain reorganizations can invalidate confirmations. Connector flows are reactive to events. They wait for new blocks, respond to confirmation updates, and handle re-orgs by adjusting their state accordingly. This event-driven model ensures transactions are shepherded to finality even when the chain behaves unexpectedly.

Connector flows also provide policy plug points as stages where you can insert custom logic before the transaction proceeds. For example, you might require approval from a policy engine before signing, enforce spending limits, check compliance rules, or route high-value transactions through additional verification. These plug points let you enforce organizational controls without modifying the core transaction logic.

# Building blocks

Connector flows are built on top of the [workflow engine](../../../workflowengine/index.md). Each connector provides flows tailored to its ecosystem, using the workflow engine's capabilities for state management, sequencing, and reliable execution. The flow handles the complexity of that specific blockchain so [APIs](../apis/index.md) can focus on the business logic.

Connector flows expose **[subflow operations](../../../workflowengine/subflows/index.md)** which are entry points that allow the flow to be invoked by parent workflows. A flow can define multiple subflow operations, each starting at a different stage and serving a different purpose.

Parent workflows (like [APIs](../apis/index.md)) bind to these subflow operations. The subflow architecture provides three key benefits:

**Reusability** — Multiple APIs can bind to the same connector flow. A token transfer API, a contract deployment API, and a custom business API can all invoke the same submission flow's operations. This means all transactions flow through a common pipeline for transaction assembly, where you can enable policy gates, compliance checks, audit logging, or any other cross-cutting concerns in one place.

**Global ordering** — When APIs invoke a subflow operation, they specify a `sequenceMap` that groups transactions for ordering. For example, `public_address:network` ensures all transactions from the same address are processed in sequence regardless of which API submitted them. Each ecosystem exposes its own ordering constraints (nonce management for EVM, UTXO selection for Bitcoin-like chains, etc.).

**Admission validation** — Connector flows can expose an admission subflow operation that runs synchronously to validate a request before accepting it. If validation passes, the transaction is persisted and the main operation is invoked asynchronously. If validation fails, the request is rejected immediately—before any state is committed.

For example, the EVM submission flow defines two subflow operations: **resolve** (an admission operation for validation and preparation which resolves the signing keys) and **submit** (the main operation for signing, submission, and confirmation tracking).

## Flow types[​](./index.md#flow-types "Direct link to Flow types")

Connectors define flow types that categorize the kinds of operations they support. The two most common patterns across blockchain ecosystems are:

- **Submission flows** — For operations that write to the blockchain (transactions, deployments, transfers)
- **Query flows** — For operations that read from the blockchain (state queries, balance checks)

Each connector implements these flow types according to its ecosystem's requirements. A connector may also define additional flow types for specialized operations unique to that blockchain.

## Submission flows[​](./index.md#submission-flows "Direct link to Submission flows")

Submission flows handle submitting a single transaction to the blockchain. They orchestrate the full transaction lifecycle:

- Validating input data
- Resolving signing keys
- Determining transaction sequence (nonce, UTXO selection, etc.)
- Building the transaction payload
- Signing the transaction
- Submitting to the blockchain
- Tracking until finality is achieved

Each connector defines its own submission flow tailored to the specific requirements of its blockchain ecosystem. The flow comes with configuration options that control behavior such as gas estimation strategies, confirmation thresholds, and retry policies.

Submission flows typically expose an optional **admission subflow** that validates and prepares the request synchronously before the main submission runs asynchronously. This lets APIs reject invalid requests immediately while still providing reliable background execution for valid ones.

Submission flows are the core mechanism for getting data onto the chain reliably.

## Query flows[​](./index.md#query-flows "Direct link to Query flows")

Query flows handle reading state from the blockchain without submitting a transaction. They are used to:

- Read smart contract state
- Check balances
- Retrieve on-chain data

Each connector defines its own query flow optimized for its ecosystem's RPC patterns and data structures, with configuration options for timeouts, caching, and retry behavior.

Query flows can also expose an optional **admission subflow** for input validation as such verifying that the request is well-formed before executing the query.

Query flows do not modify chain state and do not require signing or sequencing.

## Extensibility[​](./index.md#extensibility "Direct link to Extensibility")

Because submission and query flows are built on the same foundational building blocks of stage and event handlers, they are inherently extensible. Users can:

- **Decouple stages** — Extract individual stages from a flow to customize their behavior or replace them entirely with custom implementations.
- **Insert custom stages** — Add new stages to a flow, such as policy approval, compliance checks, or custom validation logic.
- **Compose flows** — Combine connector-provided flows with custom stages and handlers to create workflows that match specific business requirements.

This architecture means you are not locked into the out-of-the-box flow behavior. You can extend or modify flows without needing to change the connector itself.

To see how you can build on top of the provided connector flows, check out [APIs](../apis/index.md).
