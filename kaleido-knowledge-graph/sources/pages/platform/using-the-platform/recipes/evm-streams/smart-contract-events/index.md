---
title: "Smart contract events"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/smart-contract-events
scraped_at: 2026-07-23T15:54:40.030Z
---

# Smart contract events

Index events emitted by a specific smart contract. This is the most common use case for the `evmTransactions` event source: you provide the contract's event ABI and a log filter scoped to the contract address, and the indexer delivers one event per transaction containing all matching decoded events. This example listens from the chain head for a custom `DataStored` event.

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

```
{  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "abi": [          {            "anonymous": false,            "inputs": [              {                "indexed": false,                "internalType": "uint256",                "name": "data",                "type": "uint256"              }            ],            "name": "DataStored",            "type": "event"          }        ],        "logFilters": [          {            "addresses": ["0x1234567890123456789012345678901234567890"],            "eventSignatures": ["DataStored(uint256)"]          }        ],        "eventMode": "filter_decoded",        "fromBlock": "latest"      }    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "custom-event-processor",        "provider": "custom-provider"      }    }  }}
```

### Settings descriptions[​](./index.md#settings-descriptions "Direct link to Settings descriptions")

| Field | Description |
| --- | --- |
| `abi` | JSON ABI array containing the event definitions to decode. Only `event` type entries are relevant here. The indexer uses these to parse raw log data into structured decoded events. |
| `logFilters` | Array of filters that select which transactions to deliver. Each filter can specify contract `addresses` and `eventSignatures`. Filters are OR-combined: a transaction matching any filter is included. |
| `logFilters[].addresses` | Restricts matching to events emitted by the specified contract addresses. |
| `logFilters[].eventSignatures` | Restricts matching to events whose Solidity signature (e.g. `DataStored(uint256)`) matches. The signature is hashed to `topic0` for comparison. |
| `eventMode` | Controls how decoded events affect delivery. Set to `filter_decoded` to only receive transactions where at least one log matches both the ABI and a log filter, and to exclude non-matching decoded events from the payload. See the [configuration reference](../../../../web3-middleware/firefly-v2-connectors/evm/reference/evmtransactioneventsconfig/index.md) for all modes. |
| `fromBlock` | Block number (decimal or hex string) to start indexing from, or `"latest"` to begin at the current chain head. |
