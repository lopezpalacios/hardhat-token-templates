---
title: "Indexing USDC on public networks"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/indexing-usdc
scraped_at: 2026-07-23T15:54:39.283Z
---

# Indexing USDC on public networks

Index USDC `Transfer` events for a specific wallet on a public EVM network. This configuration uses two log filters (OR-combined) to capture transfers both from and to the target address via `topic1` and `topic2` matching on the indexed `from` and `to` parameters. The `eventMode` is set to `filter_decoded` so that only decoded events matching a log filter are included, and transactions with no matching events are skipped. The tuning parameters are set for high-throughput catchup against a public chain with required confirmations for finality.

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

```
{  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "abi": [          {            "anonymous": false,            "inputs": [              {                "indexed": true,                "internalType": "address",                "name": "from",                "type": "address"              },              {                "indexed": true,                "internalType": "address",                "name": "to",                "type": "address"              },              {                "indexed": false,                "internalType": "uint256",                "name": "amount",                "type": "uint256"              }            ],            "name": "Transfer",            "type": "event"          }        ],        "logFilters": [          {            "addresses": ["0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"],            "eventSignatures": ["Transfer(address,address,uint256)"],            "topic1": ["0x000000000000000000000000ffffffffffffffffffffffffffffffffffffffff"]          },          {            "addresses": ["0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"],            "eventSignatures": ["Transfer(address,address,uint256)"],            "topic2": ["0x000000000000000000000000ffffffffffffffffffffffffffffffffffffffff"]          }        ],        "eventMode": "filter_decoded",        "batchSize": 1000,        "batchTimeout": "10s",        "pollTimeout": "60s",        "fromBlock": "5030010",        "requiredConfirmations": 6,        "catchupBlockFetchAhead": 10,        "catchupPageSizeAdaptiveAlpha": 0.75,        "catchupPageSizeAdaptiveMax": 10000,        "catchupPageSizeAdaptiveMin": 10,        "catchupRetryMaxAttempts": 4,        "catchupRetryRangeReductionFactor": 2      }    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "erc20-indexer",        "provider": "custom-provider"      }    }  }}
```

### Settings descriptions[​](./index.md#settings-descriptions "Direct link to Settings descriptions")

| Field | Description |
| --- | --- |
| `abi` | The ERC-20 `Transfer` event definition. The `from` and `to` parameters are `indexed`, allowing them to be matched via topic filters. |
| `logFilters` | Two filters (OR-combined) that together capture transfers in both directions for the target address. The first filter matches on `topic1` (the `from` address), the second on `topic2` (the `to` address). |
| `logFilters[].addresses` | The USDC contract address on the target network. |
| `logFilters[].eventSignatures` | The Solidity signature of the `Transfer` event, hashed to `topic0`. |
| `logFilters[].topic1` / `topic2` | The left-padded address of the wallet to track. `topic1` corresponds to the first indexed parameter (`from`), `topic2` to the second (`to`). |
| `eventMode` | Set to `filter_decoded` to restrict delivery to transactions containing decoded events that match a log filter. |
| `batchSize` | Target number of events per batch. Set high (1000) to maximize throughput during catchup against a public chain. |
| `batchTimeout` | Maximum time to wait for a full batch before dispatching. A longer timeout (10s) reduces checkpoint write frequency during catchup. |
| `pollTimeout` | Maximum idle wait before writing a checkpoint. Set to 60s for a public chain where blocks arrive regularly. |
| `fromBlock` | The block number to begin indexing from. Set to a specific block to avoid processing the entire chain history. |
| `requiredConfirmations` | Number of subsequent blocks required before a transaction is considered final and dispatched. Set to 6 for public networks to handle short-lived forks. |
| `catchupBlockFetchAhead` | Number of blocks to prefetch during catchup. Higher values increase throughput at the cost of memory. |
| `catchupPageSizeAdaptiveAlpha` | Smoothing factor for the adaptive page size moving average. Higher values (0.75) react more quickly to changes in event density. |
| `catchupPageSizeAdaptiveMax` / `Min` | Upper and lower bounds for the adaptive page size. The indexer adjusts the `eth_getLogs` block range within these limits based on observed density. |
| `catchupRetryMaxAttempts` | Maximum retries when `eth_getLogs` returns a range-too-large error before propagating the failure. |
| `catchupRetryRangeReductionFactor` | Divisor applied to the block range on each retry after a range-too-large error. |
