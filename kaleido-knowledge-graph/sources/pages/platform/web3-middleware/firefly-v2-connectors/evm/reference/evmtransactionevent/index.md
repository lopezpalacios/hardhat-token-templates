---
title: "EVM Transaction Event"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/evmtransactionevent
scraped_at: 2026-07-23T15:55:14.885Z
---

# EVM Transaction Event

Each event payload wraps a single EVM transaction with its full on-chain context: the block header, transaction receipt, and any decoded data. Event logs that match the configured ABI are provided in the `decodedEvents` array with their parsed parameters. When tracing is enabled, native ETH transfers (including those from internal calls) are included in `ethTransfers`. Failed transactions include a `decodedError` when the revert reason can be matched against an error ABI entry.

The `transaction` field is only populated when `includeInputs` is set on the event source configuration. Fields such as `receipt.logs`, `receipt.logsBloom`, and `transaction.input` may be redacted by default to reduce payload size, and can be included via the corresponding configuration flags.

### Example[​](./index.md#example "Direct link to Example")

```
{    "idempotencyKey": "evm/11155111/block/10375585/0xde06542bae6523736776d831758f16ef047f2d7f33c1808374dbc063a04ff820/tx/79/0x2028f0c0e3c4ac2a49401aae638d7a3c1ac9227f2041e1245308e013eedc3810",    "topic": "evm.11155111.transactions.0x2028f0c0e3c4ac2a49401aae638d7a3c1ac9227f2041e1245308e013eedc3810",    "data": {        "transactionHash": "0x2028f0c0e3c4ac2a49401aae638d7a3c1ac9227f2041e1245308e013eedc3810",        "chainId": "0xaa36a7",        "block": {            "number": "0x9e51a1",            "hash": "0xde06542bae6523736776d831758f16ef047f2d7f33c1808374dbc063a04ff820",            "parentHash": "0x7b1bcde1a4197b65311c548d783a60b3ed9cfe725ba6e4e828d3e37450e3eab6",            "timestamp": "0x69a6d6b8",            "gasLimit": "0x3d0900",            "logsBloom": "0x",            "transactions": null        },        "transaction": {            "blockHash": "0xde06542bae6523736776d831758f16ef047f2d7f33c1808374dbc063a04ff820",            "blockNumber": "0x9e51a1",            "chainId": "0xaa36a7",            "from": "0xc6ea8830c0e56f1aead6de3b823d8a1b95720823",            "gas": "0x5208",            "gasPrice": "0x161f09e",            "maxFeePerGas": "0x161f09e",            "maxPriorityFeePerGas": "0x10af4d3",            "hash": "0x2028f0c0e3c4ac2a49401aae638d7a3c1ac9227f2041e1245308e013eedc3810",            "input": "0x",            "nonce": null,            "to": "0xaf12441f1334a2a288757737588c3226bca6cc80",            "transactionIndex": "0x4f",            "type": null,            "value": "0x45eadb112e000",            "v": "0x0",            "r": "0x4599d66783f5e9b011455f3074a04d3b2c2216833156f48517d34bd864ea2c51",            "s": "0x14163120a0a42d52fc3d7b1337cc7e08ff9083ac63cd3892d86f10d61b1f4b22"        },        "receipt": {            "transactionHash": "0x2028f0c0e3c4ac2a49401aae638d7a3c1ac9227f2041e1245308e013eedc3810",            "transactionIndex": "0x4f",            "blockHash": "0xde06542bae6523736776d831758f16ef047f2d7f33c1808374dbc063a04ff820",            "blockNumber": "0x9e51a1",            "from": "0xc6ea8830c0e56f1aead6de3b823d8a1b95720823",            "to": "0xaf12441f1334a2a288757737588c3226bca6cc80",            "cumulativeGasUsed": "0x6b9e09",            "effectiveGasPrice": "0x161f09e",            "gasUsed": "0x5208",            "contractAddress": null,            "logs": null,            "logsBloom": "0x",            "type": "0x2",            "status": "0x1",            "revertReason": "0x"        },        "decodedEvents": null    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `idempotencyKey` | A unique identifier for the event that should be used for de-duplication by the consumer | `string` |
| `topic` | The topic for the event | `string` |
| `data` | The event data | [`TransactionEvent`](./index.md#transactionevent) |

## TransactionEvent[​](./index.md#transactionevent "Direct link to TransactionEvent")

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

## BlockInfoJSONRPC[​](./index.md#blockinfojsonrpc "Direct link to BlockInfoJSONRPC")

| Field Name | Description | Type |
| --- | --- | --- |
| `number` | QUANTITY - the block number. null when its pending block. | `HexUint64` |
| `hash` | DATA, 32 Bytes - hash of the block. null when its pending block. | `uint8[]` |
| `parentHash` | DATA, 32 Bytes - hash of the parent block. | `uint8[]` |
| `timestamp` | QUANTITY - the unix timestamp for when the block was collated. | `HexUint64` |
| `gasLimit` | QUANTITY - the maximum gas allowed in this block. | [`HexInteger`](./index.md#hexinteger) |
| `logsBloom` | DATA, 256 Bytes - the bloom filter for the logs of the block. null when its pending block. | `uint8[]` |
| `transactions` | Array - Array of transaction objects, or 32 Bytes transaction hashes depending on the last given parameter. | `HexBytes0xPrefix[]` |

## HexInteger[​](./index.md#hexinteger "Direct link to HexInteger")

## TxInfoJSONRPC[​](./index.md#txinfojsonrpc "Direct link to TxInfoJSONRPC")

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

## HexInteger[​](./index.md#hexinteger-1 "Direct link to HexInteger")

## TxReceiptJSONRPC[​](./index.md#txreceiptjsonrpc "Direct link to TxReceiptJSONRPC")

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

## HexInteger[​](./index.md#hexinteger-2 "Direct link to HexInteger")

## LogJSONRPC[​](./index.md#logjsonrpc "Direct link to LogJSONRPC")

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

## DecodedError[​](./index.md#decodederror "Direct link to DecodedError")

| Field Name | Description | Type |
| --- | --- | --- |
| `signature` | Signature of the error from the ABI that was used to decode the error | `string` |
| `solidityDef` | Solidity representation of the error that provides more detail on the names of parameters than the signature | `string` |
| `data` | The decoded error data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

## DecodedFunctionInput[​](./index.md#decodedfunctioninput "Direct link to DecodedFunctionInput")

| Field Name | Description | Type |
| --- | --- | --- |
| `signature` | Signature of the function from the ABI that was used to decode the inputs | `string` |
| `solidityDef` | Solidity representation of the function that provides more detail on the names of parameters than the signature | `string` |
| `data` | The decoded input data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

## DecodedLogEvent[​](./index.md#decodedlogevent "Direct link to DecodedLogEvent")

| Field Name | Description | Type |
| --- | --- | --- |
| `logIndex` | The logIndex of the event allowing correlation with the full binary logs (if configured) | `HexUint64` |
| `signature` | Signature of the event from the ABI that was used to decode the log | `string` |
| `solidityDef` | Solidity representation of the event that provides more detail on the names of parameters than the signature | `string` |
| `address` | The address of the smart contract account that emitted the event log | `Address0xHex` |
| `data` | The decoded event data, represented per the configured outputFormat as an object, array of values or self-describing structure | `uint8[]` |

## ETHTransfer[​](./index.md#ethtransfer "Direct link to ETHTransfer")

| Field Name | Description | Type |
| --- | --- | --- |
| `from` | The sender address - could be an externally owned account, or a smart contract for an internal transfer | `Address0xHex` |
| `to` | The receiver address | `Address0xHex` |
| `value` | The value sent in wei | [`HexInteger`](./index.md#hexinteger) |
| `traceAddress` | For internal calls nested within the transaction, this array gives a call index stack to uniquely identify the transfer. Empty array for the outer transaction | `HexUint64[]` |

## HexInteger[​](./index.md#hexinteger-3 "Direct link to HexInteger")
