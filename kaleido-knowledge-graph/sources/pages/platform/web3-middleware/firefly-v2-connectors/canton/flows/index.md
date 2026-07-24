---
title: "Flows"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/flows
scraped_at: 2026-07-23T15:54:56.465Z
---

# Flows

The Canton connector provides connector flows that orchestrate transaction submission, contract queries, and DAR package management. These flows implement the [connector flow](../../connector-architecture/connector-flows/index.md) concepts with Canton-specific stages and operations.

| Flow | Purpose |
| --- | --- |
| `submissionDirect` | Submit commands with participant-managed signing |
| `submissionInteractive` | Submit commands with external KMS signing (prepare → sign → execute) |
| `query` | Read active contracts from the ledger |
| `dar` | Parse, upload, and vet DAR packages |

## Direct submission flow[​](./index.md#direct-submission-flow "Direct link to Direct submission flow")

[![Direct signing flow](../../../../../../assets/docs.kaleido.io/platform/assets/images/direct-flow-7533b8524c5412c5af733c375b15e6c3.png)](https://docs.kaleido.io/platform/assets/files/direct-flow-7533b8524c5412c5af733c375b15e6c3.png/)

The `submissionDirect` flow submits Canton commands using the participant's internal signing keys. Use it when all `actAs` parties are local parties on the target participant node.

### Stages[​](./index.md#stages "Direct link to Stages")

1. **[`validateTx`](../reference/handlers/canton_validate_tx/index.md)** — Validates `actAs`, commands, synchronizer, and package deployment
2. **[`recordTxPayload`](../reference/handlers/canton_record_tx_payload/index.md)** — Records transaction details and registers the completion trigger
3. **[`submitTx`](../reference/handlers/canton_submit_tx/index.md)** — Calls `CommandSubmissionService.Submit` with the transaction
4. **[`handleTxnConfirmed`](../reference/handlers/canton_handle_txn_confirmed/index.md)** *(completion)* — `GetUpdates` stream emits the transaction completion event

### Subflow operations[​](./index.md#subflow-operations "Direct link to Subflow operations")

| Operation | Type | Description |
| --- | --- | --- |
| **resolve** | Synchronous | Admission validation via `validateTx`. Fast-fails on error before any state is committed. |
| **submit** | Asynchronous | Records the transaction payload, submits the validated transaction, and waits for the completion event from the ledger. |

## Interactive submission flow[​](./index.md#interactive-submission-flow "Direct link to Interactive submission flow")

[![Interactive signing flow](../../../../../../assets/docs.kaleido.io/platform/assets/images/ext-signing-flow-01f728981051ab576318f3177a1eae43.png)](https://docs.kaleido.io/platform/assets/files/ext-signing-flow-01f728981051ab576318f3177a1eae43.png/)

The `submissionInteractive` flow submits commands using external KMS-managed signing keys through Canton's interactive submission protocol.

### Stages[​](./index.md#stages-1 "Direct link to Stages")

1. **`resolve-keys`** — Resolves Kaleido key URIs to `keyIdentifier`, `keySpec`, and `canton_fingerprint` public identifiers
2. **[`validateTx`](../reference/handlers/canton_validate_tx/index.md)** — Validates the transaction and confirms resolved key fingerprints match the `actAs` parties
3. **[`recordTxPayload`](../reference/handlers/canton_record_tx_payload/index.md)** — Records transaction details and registers the completion trigger
4. **[`prepareTx`](../reference/handlers/canton_prepare_tx/index.md)** — Calls `InteractiveSubmissionService.PrepareSubmission` and returns `preparedTransaction` with per-key signing parameters (`payload`, `signingAlgorithm`, `signingFormat`)
5. **`signMulti`** — Signs each key's `payload` in one batch (algorithm derived from `keySpec`)
6. **[`executeTx`](../reference/handlers/canton_execute_tx/index.md)** — Calls `InteractiveSubmissionService.ExecuteSubmission` with the prepared transaction and signatures
7. **[`handleTxnConfirmed`](../reference/handlers/canton_handle_txn_confirmed/index.md)** *(completion)* — `GetUpdates` stream emits the transaction completion event

### Subflow operations[​](./index.md#subflow-operations-1 "Direct link to Subflow operations")

| Operation | Type | Description |
| --- | --- | --- |
| **resolve** | Synchronous | Resolves external signing keys and validates the transaction. Fast-fails on error before submission begins. |
| **submit** | Asynchronous | Records the transaction payload, prepares the transaction, signs via KMS, executes submission, and waits for the completion event. |

See [External signing](../external-signing/index.md) for onboarding requirements, request examples, and supported key specifications.

## Query flow[​](./index.md#query-flow "Direct link to Query flow")

The `query` flow handles read-only active contract queries against Canton's StateService:

1. **[`queryActiveContracts`](../reference/handlers/canton_query_active_contracts/index.md)** — Queries active contracts with optional template, interface, or point-in-time filters

### Subflow operations[​](./index.md#subflow-operations-2 "Direct link to Subflow operations")

| Operation | Type | Description |
| --- | --- | --- |
| **query** | Synchronous | Executes a `GetActiveContracts` query and returns matching contracts immediately |

Query operations do not require signing. They execute inline and return results immediately.

## DAR management flow[​](./index.md#dar-management-flow "Direct link to DAR management flow")

The `dar` flow handles DAML archive lifecycle operations on the participant node:

### Stages[​](./index.md#stages-2 "Direct link to Stages")

1. **[`parseDARMetadata`](../reference/handlers/canton_parse_dar_metadata/index.md)** - Extract template metadata from a base64-encoded DAR file
2. **[`getDARMetadata`](../reference/handlers/canton_get_dar_metadata/index.md)** - Fetch a DAR from the node by `packageId` and extract metadata
3. **[`uploadDAR`](../reference/handlers/canton_upload_dar/index.md)** - Upload a DAR file to the Canton participant
4. **[`vetDAR`](../reference/handlers/canton_vet_dar/index.md)** - Vet (approve) a package on the ledger

### Subflow operations[​](./index.md#subflow-operations-3 "Direct link to Subflow operations")

| Operation | Type | Description |
| --- | --- | --- |
| **dar** | Synchronous or asynchronous | Performs the DAR operation selected by the `darOperation` input field |

`parseDARMetadata` and `getDARMetadata` run synchronously. `uploadDAR` and `vetDAR` run asynchronously and track completion through the workflow engine.
