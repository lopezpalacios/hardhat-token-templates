---
title: "Indexing ERC-20 tokens"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/indexing-erc20-tokens
scraped_at: 2026-07-23T15:54:38.402Z
---

# Indexing ERC-20 tokens

Index all ERC-20 `Transfer` events for a specific token contract. This is a general-purpose configuration for tracking token movements on a private or consortium chain, starting from the genesis block. The `eventMode` is set to `filter_decoded` so only transactions containing a decoded `Transfer` event from the target contract are delivered. Catchup settings use a fixed page size for predictable performance on a known chain.

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

```
{  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "abi": [          {            "anonymous": false,            "inputs": [              {                "indexed": true,                "internalType": "address",                "name": "from",                "type": "address"              },              {                "indexed": true,                "internalType": "address",                "name": "to",                "type": "address"              },              {                "indexed": false,                "internalType": "uint256",                "name": "amount",                "type": "uint256"              }            ],            "name": "Transfer",            "type": "event"          }        ],        "logFilters": [          {            "addresses": ["0x1234567890123456789012345678901234567890"],            "eventSignatures": ["Transfer(address,address,uint256)"]          }        ],        "eventMode": "filter_decoded",        "batchSize": 100,        "batchTimeout": "1s",        "pollTimeout": "15s",        "fromBlock": "0",        "requiredConfirmations": 1,        "catchupBlockFetchAhead": 25,        "catchupPageSize": 500,        "catchupRetryMaxAttempts": 5,        "catchupRetryRangeReductionFactor": 2      }    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "erc20-indexer",        "provider": "custom-provider"      }    }  }}
```

### Settings descriptions[​](./index.md#settings-descriptions "Direct link to Settings descriptions")

| Field | Description |
| --- | --- |
| `abi` | The ERC-20 `Transfer` event ABI definition with indexed `from` and `to` parameters. |
| `logFilters` | A single filter matching `Transfer` events from the target token contract address. |
| `logFilters[].addresses` | The ERC-20 token contract address to index. |
| `logFilters[].eventSignatures` | The `Transfer(address,address,uint256)` signature, matched against `topic0`. |
| `eventMode` | Set to `filter_decoded` so only transactions with at least one decoded `Transfer` event from a matching log filter are delivered. |
| `batchSize` | Target events per batch. 100 provides a balance between throughput and checkpoint granularity. |
| `batchTimeout` | Maximum wait to fill a batch (1s). Shorter timeouts ensure timely delivery on low-activity chains. |
| `pollTimeout` | Maximum idle wait before writing a checkpoint (15s). Keeps checkpoint freshness without excessive writes. |
| `fromBlock` | Set to `"0"` to index the full token history from genesis. |
| `requiredConfirmations` | Set to 1 for private/consortium chains where finality is near-instant. |
| `catchupBlockFetchAhead` | Prefetch 25 blocks ahead during catchup for higher throughput. |
| `catchupPageSize` | Fixed page size of 500 blocks per `eth_getLogs` query. Suitable for chains with known, predictable event density. |
| `catchupRetryMaxAttempts` | Maximum retries on range-too-large errors before failing. |
| `catchupRetryRangeReductionFactor` | Block range divisor on each retry (2 = halve the range). |

See the [Kaleido TypeScript SDK](https://github.com/kaleido-io/kaleido-sdk-typescript/tree/main/packages/workflow-engine-sdk#create-a-new-project) for generating a reference ERC-20 indexer using the Kaleido digital assets management APIs.
