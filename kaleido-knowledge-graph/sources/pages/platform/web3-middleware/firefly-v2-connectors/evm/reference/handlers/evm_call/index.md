---
title: "call"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_call
scraped_at: 2026-07-23T15:55:18.379Z
---

# call

This action executes an `eth_call` and decodes the returned output using the supplied ABI.

This allows you to query data from the blockchain by running `pure` or `view` transactions that run EVM logic, and return data from the blockchain. Public properties of a smart contract can be queried without needing to define a specific "getter" function.

The blockchain can make this call at the latest committed state of the blockchain, or be requested to rewind the blockchain to a previous block number to query the state at a previous point in time.

> A connection to an archive node (or a service backed by archive nodes) is required to reliably query historical blockchain state via eth_call. Non-archive nodes may only support such queries for a limited and implementation-dependent range of recent blocks.

Handler: `evm`

Action: `call`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `call` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `call` | Input for the call action. | [`CallInput`](./index.md#callinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**CallInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `abi` | Contract ABI as a JSON array of functions, events, errors, and constructor definitions used for encoding or decoding. | [`Entry\[\]`](index.md#entry) |
| `method` | Method name or constructor. | `string` |
| `outputFormat` | JSON/RPC and ABI-decoded value formatting options for eth_call return data. | `JSONFormatOptions` |
| `blockNumber` | Block tag for eth_call (defaults to "latest" when omitted): JSON-RPC tags such as "latest", "pending", "earliest", "safe", or "finalized", or a decimal or hex block number string | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `params` | Method parameters as a JSON object; takes precedence over `input` when both are supplied. | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `input` | Method parameters as a JSON array or object when `params` is not supplied. | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `from` | The from address (not encoded into the transaction directly, but used on this structure on input) | `uint8[]` |
| `nonce` | Number used once (nonce) that specifies the sequence of this transaction in all transactions sent to the chain from this signing address | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | The price per unit offered for the gas used when executing this transaction, if submitting to a chain that requires gas fees (in wei of the native chain token) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The amount provided to the miner of the block per unit of gas, in addition to the base fee (which is burned when the block is mined) | [`HexInteger`](./index.md#hexinteger) |
| `maxFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The total amount you are willing to pay per unit of gas used by your contract, which is the total of the baseFeePerGas (determined by the chain at execution time) and the maxPriorityFeePerGas | [`HexInteger`](./index.md#hexinteger) |
| `gas` | The gas limit for execution of your transaction. Must be provided regardless of whether you paying a fee for the gas | [`HexInteger`](./index.md#hexinteger) |
| `to` | The target address of the transaction. Omitted for contract deployments | `Address0xHex` |
| `value` | An optional amount of native token to transfer along with the transaction (in wei) | [`HexInteger`](./index.md#hexinteger) |
| `data` | The encoded and signed transaction payload | `uint8[]` |

**Entry**

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the ABI entry: 'event', 'error', 'function', 'constructor', 'receive', or 'fallback' | `EntryType` |
| `name` | The name of the ABI entry | `string` |
| `payable` | Functions only: Superseded by stateMutability pure/view | `bool` |
| `constant` | Functions only: Superseded by stateMutability payable/nonpayable | `bool` |
| `anonymous` | If the event is anonymous then the signature of the event does not take up a topic slot | `bool` |
| `stateMutability` | The state mutability of the function: 'pure', 'view', 'nonpayable' (the default) and 'payable' | `StateMutability` |
| `inputs` | Array of ABI parameter definitions | [`Parameter\[\]`](index.md#parameter) |
| `outputs` | Array of ABI parameter definitions | [`Parameter\[\]`](index.md#parameter) |

**Parameter**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the parameter | `string` |
| `type` | The type of the parameter per the ABI specification | `string` |
| `internalType` | Used by the solc compiler to include additional details - importantly the struct name for tuples | `string` |
| `components` | An array of components, if the parameter is a tuple | [`Parameter\[\]`](index.md#parameter) |
| `indexed` | Whether this parameter uses one of the topics, or is in the data area | `bool` |

**HexInteger**

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `methodSignature` | Signature of the method that was invoked. | `string` |
| `result` | Return data from eth_call, structured per the configured output format. | [`JSONAny`](../../simpletypes/index.md#jsonany) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA160135` | `Transaction reverted: Error: <error>, Revert data: <revertData>, Error signature: <errorSignature>` |
| `Retry` | `KA160105` | `Failed to decode call data against method <method>` |
