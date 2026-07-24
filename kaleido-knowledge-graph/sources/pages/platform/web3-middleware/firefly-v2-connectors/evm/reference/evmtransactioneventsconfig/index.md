---
title: "EVM Transaction Events Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/evmtransactioneventsconfig
scraped_at: 2026-07-23T16:10:33.840Z
---

# EVM Transaction Events Config

The EVM Transactions event source is a very flexible way to index transactions & events from the blockchain.

EVM Transaction events contain information about successful or failed transactions, including decoding of events and errors within those transactions using the supplied ABI.

Details of native ETH transfers (or chain specific gas token transfers) that occurred within the transaction, including during internal calls, are provided when tracing is enabled.

You can filter the transactions you are interested using:

- Log filters: filtering on the events emitted from Solidity code
- Note that you will receive one event per **transaction** containing all decoded events associated with that transaction, as well as other transaction details.
- See [Event mode](./index.md#eventMode) below for more details on how to tune the transactions and events you receive.
- Trace filters: filtering on the from/to of the calls that occurred within the transaction
- Requires `trace_filter` support on your chosen EVM Gateway / node
- Supported by Besu, Erigon and RETH nodes
- Incurs some additional performance overhead on the node compared to log filtering

### Event mode[​](./index.md#event-mode "Direct link to Event mode")

It is very popular to filter on events, and your application may expect to only receive transaction events that include decoded event logs according to the filter criteria. However, because multiple events of different types, from different contract addresses, might be emitted in a single transaction you need to choose the right behavior.

Options for `eventMode` setting are as follows:

- `all`: If the log/trace filter matches the transaction, then you will receive an event regardless of whether any logs can be decoded into events. If multiple logs from different addresses can be decoded, you will get all of them in the `decodedEvents` array regardless of whether they all match your log filters.
- `require_decoded`: If no logs can be decoded, then you will not get an event at all for the transaction. If at least one log can be decoded, you will get all of them in the `decodedEvents` array
- `filter_decoded`: With this setting you will only get `decodedEvents` that match your log filters, and you will only get transaction events for transactions where at least one event could be decoded.
- This setting requires you to include all log types you want to decode, in your log filters as well as in the ABI array.
- In the case of a DvP, PvP or other atomic swap transaction you might still receive multiple events from the same or different addresses in the same transaction, so your indexing logic must not assume a single event.

> If you are unsure which `eventMode` to use, and you are filtering on logs, we recommend using `filter_decoded`.

### Example[​](./index.md#example "Direct link to Example")

```
{    "fromBlock": "12345",    "enableBlockTrace": true,    "requiredConfirmations": 10,    "eventMode": "filter_decoded",    "includeInputs": true,    "decodeConstructors": true,    "outputFormat": "mode=object\u0026number=json-number\u0026bytes=hex-0x\u0026address=checksum",    "catchupPageSize": null,    "batchTimeout": null,    "batchSize": 50,    "pollTimeout": "50ms",    "abi": [        {            "type": "event",            "name": "Transfer",            "inputs": [                {                    "name": "from",                    "type": "address",                    "indexed": true                },                {                    "name": "to",                    "type": "address",                    "indexed": true                },                {                    "name": "value",                    "type": "uint256"                }            ],            "outputs": null        }    ],    "logFilters": [        {            "addresses": [                "0x240219dc82c016e6f1e57b115ad7fff724f60b01"            ],            "eventSignatures": [                "Transfer(address,address,uint256)"            ]        }    ],    "traceFilters": [        {            "addresses": [                "0x240219dc82c016e6f1e57b115ad7fff724f60b01"            ],            "excludeTo": true        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `fromBlock` | Starting block: "latest" or empty for the current chain head (default), "earliest" for genesis (block 0), or a non-negative block number as a decimal or hex string | `string` |
| `unfiltered` | If no filters are specified, this field must be set to true to state that the listener is unfiltered. This is to prevent misconfiguration, as unfiltered listening is an advanced high throughput activity | `bool` |
| `enableBlockTrace` | If set, the trace_block and trace_filter JSON/RPC functions will be used against the blockchain to provide additional block information, such as native ETH transfers (including nested transfers) | `bool` |
| `requiredConfirmations` | The number of confirmations to wait for on a transaction before delivering it to the stream. Note for important inbound flows that require monitoring prior to confirmation, you can couple the event stream to a workflow and detect additional confirmations before processing (or discarding) the event | `int` |
| `eventMode` | Adjusts the behavior for which transactions and decodedEvents are passed to your event handler. See docs for more info | `"all"` `"require_decoded"` `"filter_decoded"` |
| `includeInputs` | If set, the transaction request will also be queried in addition to the receipt for all matching transactions. If an ABI is available to decode the inputs then the inputs will be decoded | `bool` |
| `includeBinaryLogs` | If set, the original binary log topics will be included with the event as well as any decoded events | `bool` |
| `includeLogsBloom` | If set, the logs bloom data will be included with the event (normally it is redacted to save transfer bandwidth) | `bool` |
| `includeBinaryInput` | If set and combined with includeInputs, the original binary input data will be included in the event | `bool` |
| `decodeConstructors` | If set and combined with includeInputs, contract deployment transactions are introspected (via CBOR-encoded contract metadata) so constructor parameters can be decoded using the supplied ABI | `bool` |
| `omitSolidityDef` | If set, the solidityDef field will be excluded from the events to reduce the size of the event payload | `bool` |
| `omitBlockInfo` | When set, the block info (such as block gas limit and timestamp) is excluded from emitted transaction events | `bool` |
| `outputFormat` | Control on the JSON encoding of data parameters encoded in the events, including ABI decoded data layout, self-describing type information, number formatting, and byte encoding. See the EVM connector output format documentation for more details | `JSONFormatOptions` |
| `catchupPageSize` | The number of blocks to query per poll when catching up to the head of the blockchain | `int` |
| `catchupPageSizeAdaptiveMin` | When set alongside catchupPageSizeAdaptiveMax, enables adaptive page sizing. The minimum number of blocks per catchup eth_getLogs query | `int` |
| `catchupPageSizeAdaptiveMax` | When set alongside catchupPageSizeAdaptiveMin, enables adaptive page sizing. The maximum number of blocks per catchup eth_getLogs query | `int` |
| `catchupPageSizeAdaptiveAlpha` | Smoothing factor for the adaptive page size EMA in range (0,1]. Lower values react more slowly to changes in event density. Default 0.2 | `float64` |
| `catchupRetryRangeReductionFactor` | When eth_getLogs or trace_filter returns a too-many-results error, the block range is divided by this factor and retried with the lower portion. Default 2 | `int` |
| `catchupRetryMaxAttempts` | Maximum number of range-shrinking retries on too-many-results errors before propagating the error. Default 3 | `int` |
| `catchupBlockFetchAhead` | Number of blocks to fetch ahead of processing during catchup. Each queued block holds its header, receipts and traces in memory. Higher values increase throughput at the cost of memory. Default 1 (minimum), max 100 | `int` |
| `batchTimeout` | The maximum time to wait to completely fill a batch once events are available, before dispatching to the event processor | `FFDuration` |
| `batchSize` | Target number of events to collect and dispatch per batch | `int` |
| `pollTimeout` | The maximum time to wait for events to arrive, before returning to the workflow engine to allow the checkpoint to be updated | `FFDuration` |
| `abi` | An ABI JSON array of event, error and function definitions that provide a library of definitions for decoding transaction logs, input and revert binary payloads | [`Entry\[\]`](index.md#entry) |
| `logFilters` | Array of filters (OR combined) that limit dispatch of transactions based on the smart contract address and/or signature of events emitted by those transactions. Only matches successful transactions. | [`LogFilterConfig\[\]`](index.md#logfilterconfig) |
| `traceFilters` | Array of filters (OR combined) that limit dispatch of transactions based on filtering the trace_block/trace_filter output from the blockchain. Includes successful and failure transactions. Requires an EVM execution client / gateway that supports these JSON/RPC methods. If both traceFilters and logFilters are supplied, both must match | [`TraceFilterConfig\[\]`](index.md#tracefilterconfig) |

## Entry[​](./index.md#entry "Direct link to Entry")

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

## Parameter[​](./index.md#parameter "Direct link to Parameter")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the parameter | `string` |
| `type` | The type of the parameter per the ABI specification | `string` |
| `internalType` | Used by the solc compiler to include additional details - importantly the struct name for tuples | `string` |
| `components` | An array of components, if the parameter is a tuple | [`Parameter\[\]`](index.md#parameter) |
| `indexed` | Whether this parameter uses one of the topics, or is in the data area | `bool` |

## LogFilterConfig[​](./index.md#logfilterconfig "Direct link to LogFilterConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `addresses` | Match transactions containing events emitted by these smart contract addresses | `Address0xHex[]` |
| `events` | Full ABI definitions of matching events | [`Entry\[\]`](index.md#entry) |
| `eventSignatures` | ABI signatures of matching events, corresponding to definitions provided in the ABI at the top level of the configuration | `string[]` |
| `topic0` | Direct binary matches on topic[0] in the log entry, which is the signature of the event for non-anonymous events (more commonly matched using events, or eventSignatures fields) | `HexBytes0xPrefix[]` |
| `topic1` | Direct binary matches on topic[1] in the log entry | `HexBytes0xPrefix[]` |
| `topic2` | Direct binary matches on topic[2] in the log entry | `HexBytes0xPrefix[]` |
| `topic3` | Direct binary matches on topic[3] in the log entry | `HexBytes0xPrefix[]` |

## TraceFilterConfig[​](./index.md#tracefilterconfig "Direct link to TraceFilterConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `addresses` | Match transactions containing events emitted by these smart contract addresses | `Address0xHex[]` |
| `excludeTo` | Only filter on transactions that are from the supplied address, not to | `bool` |
| `excludeFrom` | Only filter on transactions that are to the supplied address, not from | `bool` |
