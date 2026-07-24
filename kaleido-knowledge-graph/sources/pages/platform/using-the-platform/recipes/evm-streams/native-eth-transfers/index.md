---
title: "Native ETH transfers"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/native-eth-transfers
scraped_at: 2026-07-23T15:54:38.551Z
---

# Native ETH transfers

Track native ETH (or chain-native gas token) transfers for a specific address by enabling block tracing. Unlike log-based filtering, trace filters operate on the internal call tree of each transaction, capturing direct sends, contract-to-contract transfers, and other value movements that do not produce event logs. This example indexes all transactions involving a given address from the genesis block.

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

```
{  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "abi": null,        "fromBlock": "0",        "enableBlockTrace": true,        "traceFilters": [          {            "addresses": ["0x1234567890123456789012345678901234567890"]          }        ]      }    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "native-eth-indexer",        "provider": "custom-provider"      }    }  }}
```

### Settings descriptions[​](./index.md#settings-descriptions "Direct link to Settings descriptions")

| Field | Description |
| --- | --- |
| `abi` | Set to `null` when no event or error decoding is needed. The indexer will still deliver full transaction and receipt data. |
| `fromBlock` | Set to `"0"` to index from the genesis block, catching all historical transfers. |
| `enableBlockTrace` | Enables `trace_block` and `trace_filter` JSON-RPC calls against the node. Required for populating the `ethTransfers` array in each event payload. The node must support the `trace` API (Besu, Erigon, RETH). |
| `traceFilters` | Array of filters applied to the trace output. Each filter specifies addresses to match on. Filters are OR-combined. |
| `traceFilters[].addresses` | Matches transactions where the specified address appears as either the sender or receiver of a call or value transfer. Use `excludeTo` or `excludeFrom` to restrict directionality. |
