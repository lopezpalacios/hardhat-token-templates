---
title: "getTxnInfo"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_get_txn_info
scraped_at: 2026-07-23T15:55:19.654Z
---

# getTxnInfo

This action queries the blockchain for a transaction and associated receipt if available.

If an ABI is supplied then the log events are queried from an available receipt.

Options are available to decode the transaction input, and control detailed formatting of the result.

> The format of the transaction info is designed to be identical to the transaction event stream events.

Handler: `evm`

Action: `getTxnInfo`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `getTxnInfo` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `getTxnInfo` | Input for the getTxnInfo action. | [`GetTxnInfoInput`](./index.md#gettxninfoinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**GetTxnInfoInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `abi` | ABI entries used to decode the transaction events and inputs. | [`Entry\[\]`](index.md#entry) |
| `transactionHash` | Hash of the transaction to retrieve. | `uint8[]` |
| `includeInputs` | If set, the transaction request will also be queried in addition to the receipt for all matching transactions. If an ABI is available to decode the inputs then the inputs will be decoded | `bool` |
| `includeBinaryLogs` | If set, the original binary log topics will be included with the event as well as any decoded events | `bool` |
| `includeLogsBloom` | If set, the logs bloom data will be included with the event (normally it is redacted to save transfer bandwidth) | `bool` |
| `includeBinaryInput` | If set and combined with includeInputs, the original binary input data will be included in the event | `bool` |
| `decodeConstructors` | If set and combined with includeInputs, contract deployment transactions are introspected (via CBOR-encoded contract metadata) so constructor parameters can be decoded using the supplied ABI | `bool` |
| `omitSolidityDef` | If set, the solidityDef field will be excluded from the events to reduce the size of the event payload | `bool` |
| `omitBlockInfo` | When set, the block info (such as block gas limit and timestamp) is excluded from emitted transaction events | `bool` |
| `outputFormat` | Control on the JSON encoding of data parameters encoded in the events, including ABI decoded data layout, self-describing type information, number formatting, and byte encoding. See the EVM connector output format documentation for more details | `JSONFormatOptions` |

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
| `transactionHash` | The EVM transaction hash. Always in 0x hex format regardless of configured outputFormat on the event stream | `uint8[]` |
| `chainId` | The chainId of the EVM chain as queried by the connector over JSON/RPC at startup | `HexUint64` |
| `block` | Block details | [`BlockInfoJSONRPC`](./index.md#blockinfojsonrpc) |
| `transaction` | Transaction input details. Only if includeInputs is set in the configuration | [`TxInfoJSONRPC`](./index.md#txinfojsonrpc) |
| `receipt` | Transaction receipt details | [`TxReceiptJSONRPC`](./index.md#txreceiptjsonrpc) |
| `decodedError` | Parsed error details. Only set when a revert occurred, was available in the receipt or trace details, and could be decoded using the supplied ABI | [`DecodedError`](./index.md#decodederror) |
| `decodedInput` | Parsed input details. Only if includeInputs is set, and the input data could be decoded using the supplied ABI. Transactions that invoke constructors also require decodeConstructors to be set | [`DecodedFunctionInput`](./index.md#decodedfunctioninput) |
| `decodedEvents` | Parsed events. Only contains the subset of events from the transaction where the log data could be decoded using the supplied ABI | [`DecodedLogEvent\[\]`](index.md#decodedlogevent) |
| `ethTransfers` | Parsed call trace entries that contained a non-zero value transfer of native ETH tokens. Only if enableBlockTrace is set | [`ETHTransfer\[\]`](index.md#ethtransfer) |

**BlockInfoJSONRPC**

| Field Name | Description | Type |
| --- | --- | --- |
| `number` | QUANTITY - the block number. null when its pending block. | `HexUint64` |
| `hash` | DATA, 32 Bytes - hash of the block. null when its pending block. | `uint8[]` |
| `parentHash` | DATA, 32 Bytes - hash of the parent block. | `uint8[]` |
| `timestamp` | QUANTITY - the unix timestamp for when the block was collated. | `HexUint64` |
| `gasLimit` | QUANTITY - the maximum gas allowed in this block. | [`HexInteger`](./index.md#hexinteger) |
| `logsBloom` | DATA, 256 Bytes - the bloom filter for the logs of the block. null when its pending block. | `uint8[]` |
| `transactions` | Array - Array of transaction objects, or 32 Bytes transaction hashes depending on the last given parameter. | `HexBytes0xPrefix[]` |

**HexInteger**

**TxInfoJSONRPC**

| Field Name | Description | Type |
| --- | --- | --- |
| `blockHash` | DATA, 32 Bytes - hash of the block where this transaction was in. null when its pending. | `uint8[]` |
| `blockNumber` | QUANTITY - block number where this transaction was in. null when its pending. | `HexUint64` |
| `chainId` | QUANTITY - the chain id. | [`HexInteger`](./index.md#hexinteger) |
| `from` | DATA, 20 Bytes - address of the sender. | `Address0xHex` |
| `gas` | QUANTITY - gas provided by the sender. | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | QUANTITY - gas price provided by the sender in Wei. | [`HexInteger`](./index.md#hexinteger) |
| `maxFeePerGas` | QUANTITY - the maximum fee per unit of gas willing to be paid for the transaction (inclusive of baseFeePerGas and maxPriorityFeePerGas). | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | QUANTITY - the maximum price of the consumed gas to be included as a tip to the validator. | [`HexInteger`](./index.md#hexinteger) |
| `hash` | DATA, 32 Bytes - hash of the transaction. | `uint8[]` |
| `input` | DATA - the data send along with the transaction. | `uint8[]` |
| `nonce` | QUANTITY - the number of transactions made by the sender prior to this one. | [`HexInteger`](./index.md#hexinteger) |
| `to` | DATA, 20 Bytes - address of the receiver. null when its a contract creation transaction. | `Address0xHex` |
| `transactionIndex` | QUANTITY - integer of the transactions index position in the block. null when its pending. | `HexUint64` |
| `type` | QUANTITY - integer of the transaction type, 0x0 for legacy transactions, 0x1 for access list types, 0x2 for dynamic fees. | `HexUint64` |
| `value` | QUANTITY - value transferred in Wei. | [`HexInteger`](./index.md#hexinteger) |
| `v` | QUANTITY - ECDSA recovery id | [`HexInteger`](./index.md#hexinteger) |
| `r` | QUANTITY - ECDSA signature r | [`HexInteger`](./index.md#hexinteger) |
| `s` | QUANTITY - ECDSA signature s | [`HexInteger`](./index.md#hexinteger) |

**HexInteger**

**TxReceiptJSONRPC**

| Field Name | Description | Type |
| --- | --- | --- |
| `transactionHash` | DATA, 32 Bytes - hash of the transaction. | `uint8[]` |
| `transactionIndex` | QUANTITY - integer of the transactions index position in the block. | `HexUint64` |
| `blockHash` | DATA, 32 Bytes - hash of the block where this transaction was in. | `uint8[]` |
| `blockNumber` | QUANTITY - block number where this transaction was in. | `HexUint64` |
| `from` | DATA, 20 Bytes - address of the sender. | `Address0xHex` |
| `to` | DATA, 20 Bytes - address of the receiver. null when its a contract creation transaction. | `Address0xHex` |
| `cumulativeGasUsed` | QUANTITY - The total amount of gas used when this transaction was executed in the block. | [`HexInteger`](./index.md#hexinteger) |
| `effectiveGasPrice` | QUANTITY - The sum of the base fee and tip paid per unit of gas. | [`HexInteger`](./index.md#hexinteger) |
| `gasUsed` | QUANTITY - The amount of gas used by this specific transaction alone. | [`HexInteger`](./index.md#hexinteger) |
| `contractAddress` | DATA, 20 Bytes - The contract address created, if the transaction was a contract creation, otherwise null. | `Address0xHex` |
| `logs` | Array - Array of log objects, which this transaction generated. | [`LogJSONRPC\[\]`](index.md#logjsonrpc) |
| `logsBloom` | DATA, 256 Bytes - Bloom filter for light clients to quickly retrieve related logs. | `uint8[]` |
| `type` | QUANTITY - integer of the transaction type, 0x0 for legacy transactions, 0x1 for access list types, 0x2 for dynamic fees. | `HexUint64` |
| `status` | QUANTITY either 1 (success) or 0 (failure) | `HexUint64` |
| `revertReason` | Non-standard extension: The encoded revert data for the transaction | `uint8[]` |

**HexInteger**

**LogJSONRPC**

| Field Name | Description | Type |
| --- | --- | --- |
| `removed` | TAG - true when the log was removed, due to a chain reorganization. false if its a valid log. | `bool` |
| `logIndex` | QUANTITY - integer of the log index position in the block. null when its pending log. | `HexUint64` |
| `transactionIndex` | QUANTITY - integer of the transactions index position log was created from. null when its pending log. | `HexUint64` |
| `blockNumber` | QUANTITY - the block number where this log was in. null when its pending. null when its pending log. | `HexUint64` |
| `transactionHash` | DATA, 32 Bytes - hash of the transactions this log was created from. null when its pending log. | `uint8[]` |
| `blockHash` | DATA, 32 Bytes - hash of the block where this log was in. null when its pending. null when its pending log. | `uint8[]` |
| `address` | DATA, 20 Bytes - address from which this log originated. | `Address0xHex` |
| `data` | DATA - variable-length non-indexed log data. (In solidity: zero or more 32 Bytes non-indexed log arguments.) | `uint8[]` |
| `topics` | Array of DATA - Array of 0 to 4 32 Bytes DATA of indexed log arguments. (In solidity: The first topic is the hash of the signature of the event (e.g., Deposit(address,bytes32,uint256)), except you declared the event with the anonymous specifier.) | `HexBytes0xPrefix[]` |

**DecodedError**

| Field Name | Description | Type |
| --- | --- | --- |
| `signature` | Signature of the error from the ABI that was used to decode the error | `string` |
| `solidityDef` | Solidity representation of the error that provides more detail on the names of parameters than the signature | `string` |
| `data` | The decoded error data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

**DecodedFunctionInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `signature` | Signature of the function from the ABI that was used to decode the inputs | `string` |
| `solidityDef` | Solidity representation of the function that provides more detail on the names of parameters than the signature | `string` |
| `data` | The decoded input data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

**DecodedLogEvent**

| Field Name | Description | Type |
| --- | --- | --- |
| `logIndex` | The logIndex of the event allowing correlation with the full binary logs (if configured) | `HexUint64` |
| `signature` | Signature of the event from the ABI that was used to decode the log | `string` |
| `solidityDef` | Solidity representation of the event that provides more detail on the names of parameters than the signature | `string` |
| `address` | The address of the smart contract account that emitted the event log | `Address0xHex` |
| `data` | The decoded event data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

**ETHTransfer**

| Field Name | Description | Type |
| --- | --- | --- |
| `from` | The sender address - could be an externally owned account, or a smart contract for an internal transfer | `Address0xHex` |
| `to` | The receiver address | `Address0xHex` |
| `value` | The value sent in wei | [`HexInteger`](./index.md#hexinteger) |
| `traceAddress` | For internal calls nested within the transaction, this array gives a call index stack to uniquely identify the transfer. Empty array for the outer transaction | `HexUint64[]` |

**HexInteger**

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA160167` | `Transaction with hash %!s(MISSING) could not be queried` |
