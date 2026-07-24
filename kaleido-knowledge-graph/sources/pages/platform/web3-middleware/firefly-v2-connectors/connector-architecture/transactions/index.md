---
title: "Connector transactions"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/transactions
scraped_at: 2026-07-23T16:10:31.052Z
---

# Connector transactions

Transactions are the fundamental building block behind every API call. When you invoke an API operation, you create a workflow [transaction](../../../workflowengine/reference/transaction/index.md) which is a tracked unit of work that moves through the connector flow until completion.

These are workflow transactions, not blockchain transactions. A single workflow transaction may result in one blockchain transaction, multiple blockchain transactions, or none at all, depending on the workflow logic and the operation being performed.

Understanding transaction semantics is key to working with connectors effectively. Connectors expose these semantics through their API operations where each operation declares whether it runs synchronously or asynchronously and what guarantees it provides. This lets you choose the right approach for your use case: reliable delivery for submissions, or immediate results for queries.

For details on transaction lifecycle, state management, and the transaction API, see the [workflow engine documentation](../../../workflowengine/index.md).

## Synchronous vs asynchronous[​](./index.md#synchronous-vs-asynchronous "Direct link to Synchronous vs asynchronous")

Every blockchain ecosystem has operations that are naturally asynchronous and others that are naturally synchronous. Submitting a transaction that changes state on-chain is asynchronous: you send it, wait for it to be included in a block, and wait for confirmations. Reading data from the chain is synchronous as you query the node and get an immediate response.

Connectors reflect this reality in how they expose operations through the APIs whether Standard or Custom:

**Asynchronous operations** are for submissions that modify blockchain state. The transaction is persisted immediately and returns a transaction ID. The workflow runs in the background until completion even if the caller disconnects or the system restarts. This provides the delivery guarantees required for blockchain submissions, where you need certainty that your transaction will be processed.

**Synchronous operations** are for queries that read blockchain state. The workflow execution runs inline with your API call, state is held only in memory, and the result is returned directly in the response. This is ideal for read operations where you need the result immediately and don't need persistence.

### How this maps to APIs[​](./index.md#how-this-maps-to-apis "Direct link to How this maps to APIs")

**Standard APIs** expose operations that match the ecosystem's capabilities. For example, an EVM connector's "invoke smart contract" API has an asynchronous operation for submitting transactions, while the "query smart contract" API has a synchronous operation for reading state.

**Custom APIs** generated from interface definitions follow the same pattern. When you use an API generator (like the ABI generator for EVM contracts), the generator inspects the interface and creates:

- **Asynchronous operations** for state-changing functions (e.g., functions that are not marked as `view` or `pure` in Solidity)
- **Synchronous operations** for read-only functions (e.g., `view` and `pure` functions in Solidity)

This means the generated API automatically has the right semantics for each function—submissions that need reliable delivery get asynchronous operations, while queries that need immediate results get synchronous operations.

These semantics come directly from the [workflow engine's runtime model](../../../workflowengine/runtimemodel/index.md). APIs are workflows, and each API operation maps to a workflow operation with its execution type. The workflow engine handles the mechanics—persisting asynchronous transactions, managing their lifecycle, and executing synchronous operations inline.

## Tracking progress through state[​](./index.md#tracking-progress-through-state "Direct link to Tracking progress through state")

Each transaction carries state that is updated as it moves through the flow. You can query a transaction at any time to see its current stage, accumulated state data, and any errors that have occurred.

This is useful for:

- **Monitoring progress** — See which stage a transaction has reached (e.g., validating, signing, submitted, confirming)
- **Debugging issues** — Inspect the state to understand why a transaction failed or is stuck
- **Building UIs** — Display real-time status to users as their transaction progresses

The state includes outputs from each completed stage, so you can trace exactly what happened such as what gas price was calculated, what nonce was assigned, what transaction hash was returned, how many confirmations have been received.

## Idempotency keys[​](./index.md#idempotency-keys "Direct link to Idempotency keys")

Idempotency keys are critical for safe blockchain interactions, and every asynchronous operation across all connector APIs supports them.

Here's the problem: when you submit a request, many things can go wrong between your application and the blockchain. The network can fail, a service can restart, or a timeout can occur and you may not know whether your request was processed or not. If you simply retry, you risk submitting the same transaction twice. On a blockchain, that means double-spending, duplicate token transfers, or repeated contract calls with real financial consequences.

Idempotency keys solve this. By providing a unique key with each request, you can safely retry as many times as needed. The connector tracks which keys have been used:

- **First submission** — The request is accepted and processed normally
- **Duplicate submission** — The connector rejects the request with an error, preventing a duplicate

This pattern is essential for building reliable systems. Your application can implement retry logic without fear of causing duplicates. If a request times out, retry it with the same idempotency key. If your application crashes mid-submission, restart and retry with the same key. The connector ensures exactly-once processing regardless of how many times you submit.

This is why idempotency keys are a standard feature across all connector APIs whether you're working with EVM chains, Solana, Bitcoin, or any other ecosystem. The underlying blockchain may differ, but the need for safe, retryable submissions is universal.
