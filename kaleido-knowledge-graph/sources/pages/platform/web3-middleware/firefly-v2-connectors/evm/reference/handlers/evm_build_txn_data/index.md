---
title: "buildTxnData"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_build_txn_data
scraped_at: 2026-07-23T15:55:18.378Z
---

# buildTxnData

This action builds the binary `data` field of an Ethereum transaction from structured inputs: a smart contract function call, contract deployment bytecode.

Common transaction shapes on Ethereum include:

- Regular transfers: value moves from one account to another. The `data` field is optional.
- Contract deployment: no `to` address. The `data` field carries the contract creation bytecode.
- Contract calls: the `to` address is the contract. The `data` field encodes the function selector and parameters.

Use this action when you need Application Binary Interface (ABI) encoded `data` for deployment or for calling a contract.

For regular transfers, you can still attach arbitrary bytes in `data`, but that usually does not require this action.

Handler: `evm`

Action: `buildTxnData`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `buildTxnData` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `buildTxnData` | Input for the buildTxnData action. | [`BuildTxnDataInput`](./index.md#buildtxndatainput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**BuildTxnDataInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `abi` | Contract ABI as a JSON array of functions, events, errors, and constructor definitions used for encoding or decoding. | [`Entry\[\]`](index.md#entry) |
| `method` | Function name or constructor. | `string` |
| `bytecode` | Contract bytecode for contract deployment. | `uint8[]` |
| `params` | Function parameters as a JSON object; takes precedence over `input` when both are supplied. | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `input` | Function parameters as a JSON array or object when `params` is not supplied. | [`JSONAny`](../../simpletypes/index.md#jsonany) |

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

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `data` | Encoded calldata written to the transaction `data` field. | `uint8[]` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA160101` | `Method '<method>' does not match the name or signature of any function in the supplied ABI%!(EXTRA string=<abi>)` |
| `Failure stage` | `KA160100` | `Cannot specify method name '<method>' along with bytecode for deployment` |
