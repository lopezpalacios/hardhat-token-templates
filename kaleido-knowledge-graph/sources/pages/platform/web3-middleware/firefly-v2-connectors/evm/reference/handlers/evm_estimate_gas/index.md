---
title: "estimateGas"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_estimate_gas
scraped_at: 2026-07-23T15:55:19.463Z
---

# estimateGas

This action calls `eth_estimateGas` to estimate a gas limit for the transaction. If the input already specifies a non-zero gas limit, that value is returned and no on-chain estimation is performed.

This pre-execution of the transaction does not guarantee the same gas usage as the final transaction when it is included in a block, particularly if other transactions are executed before it or included alongside it.

Reasons include:

- Behavior in the smart contract that depends on state which may change
- Behavior in the smart contract that is affected by block number or block timestamp
- Data structures in the smart contract that may incur increasing gas costs over time

For these reasons, a percentage margin should be added to gas estimates to account for differences between the estimated and actual gas usage. This helps reduce the risk of transactions failing due to running out of gas.

Some transactions cannot be estimated, as they would revert under the current state but may succeed once prior in-flight transactions have been mined. Estimation is performed against the current state of the blockchain and does not account for pending state changes.

> For production applications with well-tested and predictable transaction patterns, consider providing a gas limit explicitly as part of the transaction payload. This avoids the overhead of pre-executing transactions on nodes and allows you to supply a validated gas limit with appropriate headroom.

Handler: `evm`

Action: `estimateGas`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `scaleFactor` | A multiplier applied to gas estimates to provide safety margin | `float64` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `estimateGas` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `estimateGas` | Input for the estimateGas action. | [`EstimateGasInput`](./index.md#estimategasinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**EstimateGasInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `blockNumber` | Optional block tag for eth_estimateGas; when omitted the node uses its default. Same string forms as eth_call (e.g. "latest", "pending", or a decimal/hex block number) | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `abi` | Contract ABI used to decode revert data when eth_estimateGas fails with a revert. | [`Entry\[\]`](index.md#entry) |
| `errorFormat` | Formatting options for serialized revert payload when eth_estimateGas fails with a revert. | `JSONFormatOptions` |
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
| `chainId` | Chain ID returned with the gas estimate. | `string` |
| `gasUsed` | Gas used reported by the node for the estimate, when the call completed without a fixed gas limit. | [`HexInteger`](./index.md#hexinteger) |
| `scaledEstimate` | Final gas estimate after applying the configured scale factor. | [`HexInteger`](./index.md#hexinteger) |

**HexInteger**

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA160164` | `Gas estimation failed.` |
| `Retry` | `KA160133` | `Failed to obtain the chain ID` |
| `Retry` | `KA160165` | `Transient error from gas estimation.` |
