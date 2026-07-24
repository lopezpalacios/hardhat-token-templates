---
title: "APIs"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis
scraped_at: 2026-07-23T16:10:27.367Z
---

# APIs

APIs are the primary entrypoint for interacting with a connector. They expose HTTP endpoints that let you submit transactions, query blockchain state, and deploy contracts. Each API comes with an auto-generated OpenAPI specification, making it easy to integrate with any HTTP client or generate client SDKs.

[![API Architecture](../../../../../../assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg)](https://docs.kaleido.io/platform/assets/files/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg/)

## Standard APIs[​](./index.md#standard-apis "Direct link to Standard APIs")

Standard APIs represent the fundamental operations available in a blockchain ecosystem: the common things you can do on that chain regardless of any specific application or contract.

Each ecosystem defines its own set of standard APIs based on what that protocol supports. Common operations across distributed ledger technologies include:

- **Sending transactions** — Transfer value or invoke operations on the network
- **Querying state** — Read data from the ledger without modifying it
- **Managing accounts** — Create, fund, or check balances of accounts
- **Deploying code** — Deploy smart contracts or programs to the network
- **Staking** — Delegate tokens to validators or participate in consensus
- **Token operations** — Mint, transfer, or burn fungible and non-fungible tokens

For example, an Ethereum mainnet connector might expose standard APIs for invoking smart contracts, deploying contracts, querying contract state, and transferring ETH. A Solana connector might expose APIs for program invocations, account management, and SPL token operations. Each connector surfaces the capabilities that make sense for its ecosystem.

These are protocol-level capabilities that exist because the blockchain supports them, not because of any particular application built on top.

### The simplest transaction API[​](./index.md#the-simplest-transaction-api "Direct link to The simplest transaction API")

Each connector provides a standard API for submitting a basic transaction in that ecosystem. This gives developers access to the fundamental building block of blockchain interaction.

For example, for EVM chains, a submitted transaction includes:

| Field | Description |
| --- | --- |
| **from** | The address of the sender that will sign the transaction (must be an externally-owned account) |
| **to** | The receiving address (an EOA for value transfer, or a contract address for contract execution) |
| **signature** | Generated when the sender's private key signs the transaction, confirming authorization |
| **nonce** | A sequentially incrementing counter indicating the transaction number from this account |
| **value** | Amount of ETH to transfer from sender to recipient (in wei, where 1 ETH = 1e18 wei) |
| **data** | Optional field for arbitrary data (smart contract call data, messages, etc.) |
| **gasLimit** | Maximum gas units the transaction can consume |
| **maxPriorityFeePerGas** | Maximum tip to the validator for transaction inclusion (EIP-1559) |
| **maxFeePerGas** | Maximum total fee per gas unit, inclusive of base fee and priority fee (EIP-1559) |

The connector flow handles the complexity of assembling these fields correctly: resolving the signing key, calculating gas, managing nonces, and building the properly formatted transaction. The API abstracts this into a simple interface where you specify the intent (who, what, how much) and the connector handles the rest.

Other ecosystems have their own transaction structures. The Canton connector defines a model with fields relevant to Canton transactions (accounts, instructions, recent blockhash), the Bitcoin connector would expose UTXO-based inputs and outputs.

## Custom APIs[​](./index.md#custom-apis "Direct link to Custom APIs")

Custom APIs are APIs you create for your specific use case. They can serve:

- **Smart contracts** — Type-safe endpoints for a specific contract, with operations for each function
- **dApps** — APIs that combine multiple contract interactions into higher-level business operations
- **Custom workflows** — APIs that orchestrate blockchain operations with your own logic, approvals, or integrations

Custom APIs can be **generated** or **manually defined**:

### Generated APIs[​](./index.md#generated-apis "Direct link to Generated APIs")

Connectors can provide generators that create APIs from interface definitions. For example:

- An **ABI generator** for EVM chains creates operations from a Solidity contract's ABI
- A **Dar generator** for Canton creates operations from templates and choices defined in a dar file.

Generated APIs give you typed endpoints for each function instead of manually specifying the ABI and method name on every call, you get clean paths like `transfer` or `balanceOf` with validated inputs.

### Manually defined APIs[​](./index.md#manually-defined-apis "Direct link to Manually defined APIs")

You can also define custom APIs directly as workflow definitions. This is useful when you want to:

- Combine multiple blockchain operations into a single API call
- Add custom validation, transformation, or business logic
- Integrate with external systems as part of the workflow
- Create domain-specific APIs that abstract away blockchain details

## Operation types[​](./index.md#operation-types "Direct link to Operation types")

API operations are either **asynchronous** or **synchronous**. These semantics come directly from the [workflow engine's runtime model](../../../workflowengine/runtimemodel/index.md). APIs are workflows, and each API operation maps to a workflow operation with its execution type.

| Type | Behavior | Use case |
| --- | --- | --- |
| `asynchronous` | Returns immediately with a transaction ID. Runs in background until completion, even if the caller disconnects. | Blockchain submissions where you need reliable delivery |
| `synchronous` | Runs inline with the API call. Returns result directly when complete. | Quick reads/queries where you need the result immediately |

**Asynchronous operations** provide the transaction monitoring and orchestration required for blockchain submissions. Once accepted, the transaction will run to completion regardless of client connectivity. This is essential for operations that may take time such as waiting for transaction finality. Asynchronous operations can still include synchronous validation by invoking an admission subflow. this lets you validate inputs, resolve keys, or perform other checks before committing to the transaction.

**Synchronous operations** are ideal for blockchain queries and reads. The caller waits for the result, which is returned directly in the API response.

## How APIs work[​](./index.md#how-apis-work "Direct link to How APIs work")

Under the covers, APIs are implemented as workflows. When you deploy an API, the workflow engine generates REST endpoints for each operation defined in the workflow.

APIs bind to [connector flows](../connector-flows/index.md) to perform the actual blockchain work. When you call an API operation:

1. The API validates your request against its input schema
2. The API invokes the bound subflow operation on the connector flow
3. The connector flow executes the blockchain operation
4. Results flow back through the API to your response

## Inherited configurability[​](./index.md#inherited-configurability "Direct link to Inherited configurability")

Both standard and custom APIs inherit the full configurability of the underlying connector flows they bind to. When you deploy an API, you specify which connector flow instances to use. Those flows carry their own [configuration profiles](../configuration/index.md) that can control things:

- **Gas pricing** — EIP-1559 vs legacy format, gas oracle integration, price caps
- **Gas estimation** — Scale factors for safety margins
- **Confirmation tracking** — Required confirmation count, resubmission timeouts
- **Error handling** — How to classify and recover from different error types
- **Nonce Management** - How nonce is assigned and managed

This means a single API definition can be deployed multiple times with different configurations:

- A high-value transaction API bound to flows with conservative confirmation thresholds
- A high-throughput API bound to flows optimized for speed
- Separate deployments for mainnet vs testnet with ecosystem-appropriate settings

The API layer focuses purely on the interface (what operations are available, what inputs they accept), while the connector flows handle the blockchain-specific mechanics.
