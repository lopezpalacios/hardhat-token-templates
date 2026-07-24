---
title: "Flows"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/flows
scraped_at: 2026-07-23T15:55:11.978Z
---

# Flows

The EVM connector provides connector flows that orchestrate the complete transaction lifecycle for EVM chains. These flows implement the [connector flow](../../connector-architecture/connector-flows/index.md) concepts with EVM-specific stages and operations.

## Submission flow[​](./index.md#submission-flow "Direct link to Submission flow")

The submission flow handles transactions that modify blockchain state. It orchestrates the complete lifecycle from validation to confirmation:

1. **validate-input** — Validates ABI, builds transaction data (`eth_call` dry-run)
2. **resolve-signing-key** — Resolves the key lookup to a signing identity
3. **simulate-transaction** — Estimates gas, captures chain ID, detects early failures
4. **assign-nonce** — Allocates nonce using queue reduction for correct ordering
5. **calculate-gas-price** — Retrieves gas price from configured sources
6. **calculate-txn-digest** — Builds the signing payload (EIP-1559 or legacy format)
7. **create-txn-signature** — Signs via the Key Management System
8. **build-txn-payload** — Assembles the final signed transaction
9. **submit-and-wait** — Submits to the network and monitors for confirmation

### Subflow operations[​](./index.md#subflow-operations "Direct link to Subflow operations")

The submission flow exposes two subflow operations:

| Operation | Type | Description |
| --- | --- | --- |
| **resolve** | Synchronous | Admission operation that validates input and resolves the signing key. Allows APIs to validate requests before committing. |
| **submit** | Asynchronous | Full submission operation that assigns nonce, signs, submits, and waits for confirmation. |

This two-operation design allows APIs to validate requests synchronously before committing to the transaction. If validation fails, the request is rejected immediately—before any state is committed or nonce is allocated.

## Query flow[​](./index.md#query-flow "Direct link to Query flow")

The query flow handles read-only smart contract calls that don't modify blockchain state:

1. **call** — Builds call data from ABI, executes `eth_call`, decodes output

### Subflow operations[​](./index.md#subflow-operations-1 "Direct link to Subflow operations")

| Operation | Type | Description |
| --- | --- | --- |
| **query** | Synchronous | Executes an `eth_call` and returns the decoded result |

Query operations don't require signing or nonce management. They execute inline and return results immediately.

## Configuration bindings[​](./index.md#configuration-bindings "Direct link to Configuration bindings")

Both flows accept [configuration profiles](../../connector-architecture/configuration/index.md) that control their behavior:

| Config type | Applies to | Purpose |
| --- | --- | --- |
| `evm.gasPricing` | Submission | Gas price calculation strategy |
| `evm.gasEstimation` | Submission | Gas limit estimation settings |
| `evm.confirmations` | Submission | Finality tracking and resubmission |
| `evm.submission` | Submission | Error classification and retry behavior |

When deploying a flow instance, you bind profiles to configure its behavior. Different instances of the same flow definition can have different configurations—one for high-value transactions with conservative settings, another for high-throughput with aggressive gas pricing.

## Sequence map[​](./index.md#sequence-map "Direct link to Sequence map")

The submission flow uses a `sequenceMap` of `public_address:network` to ensure correct transaction ordering. All transactions from the same address on the same network are serialized, preventing nonce collisions while allowing parallel processing across different addresses.

See [nonce management](../nonce-management/index.md) for details on how nonce allocation works within the flow.
