---
title: "APIs"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/apis
scraped_at: 2026-07-23T15:55:10.661Z
---

# APIs

The EVM connector exposes both chain standard APIs for generic blockchain interaction and the ability to generate custom APIs from contract ABIs.

## Chain Standard API (EVM)[​](./index.md#chain-standard-api-evm "Direct link to Chain Standard API (EVM)")

This API contains a set of foundational operations for submitting EVM transactions including transferring native value, deploying smart contracts, querying state, and invoking smart contract functions.

### Native Currency[​](./index.md#native-currency "Direct link to Native Currency")

#### /native/transfer[​](./index.md#nativetransfer "Direct link to /native/transfer")

Transfer native value between addresses.

**Operation:** `transfer` (asynchronous)

**Input:**

```
{  "key": "my-signing-key",    // Key lookup (resolves to the 'from' address)  "to": "0x...",              // Recipient address (EOA or contract)  "value": "0x...",           // Optional: Amount in wei (hex)  "options": "0x...",            // Optional: Additional options for the transaction  "gas": "0x...",             // Optional: Fixed gas limit (hex)}
```

#### Why `key` instead of `from`[​](./index.md#why-key-instead-of-from "Direct link to why-key-instead-of-from")

The input uses `key` rather than a raw `from` address because the connector needs to resolve which signing key to use. The `key` field is a key identifier that the connector resolves to:

1. **The signing key** — Used to sign the transaction
2. **The `from` address** — The Ethereum address derived from that key

This abstraction is important because:

- The platform supports multiple ways to identify keys: by key identifier, by path, or by public identifier (which includes raw Ethereum addresses). This flexibility lets you reference keys in whatever way fits your application.
- The same key lookup works across transaction submission and read-only queries.
- For queries (`eth_call`), some contract methods behave differently based on `msg.sender`. For example, owner-only view functions or methods that return caller-specific data. The `key` resolves to an address that becomes the `from` in the query, even though no signing occurs.

The connector resolves and fills in fields you don't provide:

| Transaction field | If not provided |
| --- | --- |
| **key** | Required (resolves to signing key and `from` address) |
| **to** | Optional (omit for contract deployment) |
| **value** | Defaults to 0 |
| **data** | Defaults to empty |
| **nonce** | Automatically assigned by the connector |
| **gas** | Estimated via `eth_estimateGas` |
| **gasPrice** / **maxFeePerGas** / **maxPriorityFeePerGas** | Calculated from configuration profile |

### Smart Contracts[​](./index.md#smart-contracts "Direct link to Smart Contracts")

#### /contract/invoke[​](./index.md#contractinvoke "Direct link to /contract/invoke")

Submit a transaction to invoke a smart contract function.

**Operation:** `invoke` (asynchronous)

**Input:**

```
{  "to": "0x...",           // Contract address  "abi": [...],            // Function ABI  "method": "transfer",    // Function name  "input": [...],          // Function arguments  "key": "my-key",         // Signing key lookup  "value": 0,              // Optional: ETH to send (in wei)  "gas": 100000,           // Optional: Fixed gas limit  "options": {}}
```

**/contract/deploy**

Deploy a smart contract.

**Operation:** `deploy` (asynchronous)

**Input:**

```
{  "bytecode": "0x...",     // Contract bytecode  "abi": [...],            // Constructor ABI  "input": [...],          // Constructor arguments  "key": "my-key",         // Signing key lookup  "value": 0,              // Optional: ETH to send with deployment  "gas": 3000000,          // Optional: Fixed gas limit  "options": {}}
```

**/contract/query**

Read-only contract queries using `eth_call` (does not submit a transaction).

**Operation:** `query` (synchronous)

Unlike the transaction APIs, this does not create a blockchain transaction — it simulates execution and returns the result immediately.

**Input:**

```
{  "to": "0x...",           // Contract address  "from": "0x...",         // Optional address to use as the 'from' field for the call  "abi": [...],            // Function ABI  "method": "balanceOf",   // Function name  "input": ["0x..."],      // Function arguments  "blockNumber": "latest", // Optional: Block number or tag  "options": {}}
```

**Output:**

```
{  "methodSignature": "balanceOf(address)",  "output": {    "0": "1000000000000000000"  }}
```

## Custom APIs[​](./index.md#custom-apis "Direct link to Custom APIs")

For type-safe interaction with specific contracts, the EVM connector includes an **ABI generator** that creates custom APIs from Ethereum ABIs.

### How it works[​](./index.md#how-it-works "Direct link to How it works")

1. **Provide the ABI** — Either POST the contract's ABI (and optionally bytecode and devDocs) to the generator endpoint OR select a Build from the smart contract manager
2. **Receive a workflow definition** — The generator returns a complete workflow with typed operations
3. **Deploy the API** — Deploy the generated workflow with subflow bindings to connector flows

### Generated operations[​](./index.md#generated-operations "Direct link to Generated operations")

One `deploy` operation is generated for the ABI. Additonally for each function in the ABI, the generator creates:

| ABI function type | Generated operation | Operation type |
| --- | --- | --- |
| State-changing function | `send.<functionName>` | asynchronous |
| Any function | `call.<functionName>` | synchronous |
| Any function | `view.<functionName>` | synchronous |

Each operation has:

- **Typed input schema** derived from the function's Solidity parameters
- **Typed output schema** (for call operations) derived from return values
- **Pre-configured method and ABI** embedded in the workflow

**Example: ERC-20 token**

For a simple ERC-20 token contract, the generator might produce:

```
Operations:  - deploy              (async) - Deploy new token instance  - send.transfer       (async) - Transfer tokens  - send.approve        (async) - Approve spender  - send.transferFrom   (async) - Transfer from approved address  - call.balanceOf      (sync)  - Query balance  - call.allowance      (sync)  - Query allowance  - call.totalSupply    (sync)  - Query total supply  - call.name           (sync)  - Query token name  - call.symbol         (sync)  - Query token symbol  - call.decimals       (sync)  - Query decimals
```

Additional operations will be generated for an ERC-20 token contract supporting additional features.

Invoking `send.transfer`:

```
{  "to": "0xRecipient...",  "input": {    "amount": "1000000000000000000"  },  "key": "my-key"}
```

No ABI required — the workflow already knows the function signature.

## Transaction field overrides[​](./index.md#transaction-field-overrides "Direct link to Transaction field overrides")

Gas and nonce fields are **top-level transaction fields**, not inside `options`. This is consistent with how `sendTransaction` works—all transaction APIs share the same structure.

**Gas fields**

Provide gas fields directly on the transaction to override automatic estimation and pricing:

| Field | Type | Description |
| --- | --- | --- |
| `gas` | integer or hex string | Fixed gas limit — skips `eth_estimateGas` |
| `gasPrice` | integer or hex string | Legacy gas price (mutually exclusive with EIP-1559 fields) |
| `maxFeePerGas` | integer or hex string | EIP-1559 maximum fee per gas |
| `maxPriorityFeePerGas` | integer or hex string | EIP-1559 priority fee (tip) |

```
{  "key": "my-key",  "to": "0x...",  "method": "transfer",  "input": ["0x...", 1000],  "gas": 100000,  "maxFeePerGas": "0x6fc23ac00",  "maxPriorityFeePerGas": "0x77359400"}
```

When you provide gas values directly, the connector uses them as-is instead of estimating (`eth_estimateGas`) or calculating from configuration profiles.

**Nonce field**

Provide a fixed nonce to bypass automatic allocation:

| Field | Type | Description |
| --- | --- | --- |
| `nonce` | integer or hex string | Fixed nonce — bypasses automatic allocation |

```
{  "key": "my-key",  "to": "0x...",  "nonce": 5}
```

!!! warning "Use with caution" Providing your own nonce bypasses the connector's nonce management. You're responsible for ensuring the nonce is correct and doesn't create gaps.

## API options[​](./index.md#api-options "Direct link to API options")

All transaction APIs accept an `options` object for per-request behavior customization. These control non-transaction-field behaviors.

### Nonce allocation options[​](./index.md#nonce-allocation-options "Direct link to Nonce allocation options")

Control automatic nonce allocation behavior. See [Nonce Management](../nonce-management/index.md) for detailed documentation.

| Option | Type | Description |
| --- | --- | --- |
| `nonceAllocation.useNonceGap` | boolean | Use a gap nonce instead of the next sequential nonce |
| `nonceAllocation.attemptGapFill` | boolean | Auto-generate a self-transfer to fill the gap |
| `nonceAllocation.previousTxnsCondition` | string | Override when nonce allocation occurs (`requireNonce`, `requireSigned`, `requireSubmitted`, `requireCompleted`) |

**Control nonce allocation timing** — Override the configuration profile setting:

```
{  "key": "my-key",  "to": "0x...",  "options": {    "nonceAllocation": {      "previousTxnsCondition": "requireSubmitted"    }  }}
```

**Gap filling** — Use gap nonces for your transactions:

```
{  "key": "my-key",  "to": "0x...",  "method": "transfer",  "input": [...],  "options": {    "nonceAllocation": {      "useNonceGap": true    }  }}
```

**Automatic gap filling** — Generate empty self-transfers to consume gaps:

```
{  "key": "my-key",  "options": {    "nonceAllocation": {      "useNonceGap": true,      "attemptGapFill": true    }  }}
```

### Estimation options[​](./index.md#estimation-options "Direct link to Estimation options")

Control gas estimation behavior:

| Option | Type | Description |
| --- | --- | --- |
| `estimateBlockNumber` | string | Block number or tag for `eth_estimateGas` (e.g., "latest", "pending") |
| `outputFormat` | string | Format for revert information in error responses |

```
{  "key": "my-key",  "to": "0x...",  "options": {    "estimateBlockNumber": "pending",    "outputFormat": "json"  }}
```

## Quick reference: All transaction options[​](./index.md#quick-reference-all-transaction-options "Direct link to Quick reference: All transaction options")

A complete summary of all per-request options available when submitting transactions.

**Transaction fields (top-level)**

These are EVM transaction fields, provided at the top level of your request:

| Field | Type | Default behavior | When to override |
| --- | --- | --- | --- |
| `gas` | integer/hex | Estimated via `eth_estimateGas` | You know the exact gas needed |
| `gasPrice` | integer/hex | Calculated from config profile | Legacy transactions with specific price |
| `maxFeePerGas` | integer/hex | Calculated from config profile | EIP-1559 with specific max fee |
| `maxPriorityFeePerGas` | integer/hex | Calculated from config profile | EIP-1559 with specific tip |
| `nonce` | integer/hex | Auto-allocated by connector | Manual nonce management (use with caution) |

**Options object**

Behavioral options nested under `options`:

| Option path | Type | Default | Effect |
| --- | --- | --- | --- |
| `options.nonceAllocation.previousTxnsCondition` | string | From config profile | When nonce allocation occurs: `requireNonce`, `requireSigned`, `requireSubmitted`, `requireCompleted` |
| `options.nonceAllocation.useNonceGap` | boolean | `false` | Use a gap nonce instead of next sequential |
| `options.nonceAllocation.attemptGapFill` | boolean | `false` | Auto-generate self-transfer to fill gap |
| `options.estimateBlockNumber` | string | `"pending"` | Block reference for gas estimation |
| `options.outputFormat` | string | — | Format for error/revert information |

**Complete example**

```
{  "key": "treasury-signer",  "to": "0xContractAddress",  "method": "transfer",  "input": ["0xRecipient", "1000000000000000000"],  "value": 0,    "gas": 100000,  "maxFeePerGas": "0x6fc23ac00",  "maxPriorityFeePerGas": "0x77359400",    "options": {    "nonceAllocation": {      "previousTxnsCondition": "requireSigned"    },    "estimateBlockNumber": "latest"  }}
```

**See also**

- [Nonce Management](../nonce-management/index.md) — Detailed nonce allocation and gap filling
- [Gas Management](../gas-management/index.md) — Gas pricing strategies and estimation
