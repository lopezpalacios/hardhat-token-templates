---
title: "Querying historical balances at a specific block"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/querying-historical-balances
scraped_at: 2026-07-23T16:09:54.386Z
---

# Querying historical balances at a specific block

## Background[​](./index.md#background "Direct link to Background")

When a transfer is indexed into the asset manager, balance changes are automatically created for the `from` and `to` addresses. Each balance change records the running `balanceBefore` and `balanceAfter` values, forming an append-only ledger.

Each balance change is assigned a `name` derived from the transfer's `protocolId` and an index:

```
{protocolId}/{index}
```

For example, a transfer with protocolId `000000145646/000000/000000` produces two balance changes:

| Name | Address | Operation | Amount | Balance After |
| --- | --- | --- | --- | --- |
| `000000145646/000000/000000/000000` | `0xabc...` (sender) | subtract | 100 | 900 |
| `000000145646/000000/000000/000001` | `0xdef...` (receiver) | add | 100 | 200 |

Because protocol IDs are zero-padded, the `name` field sorts lexicographically in block order. This means you can filter and sort by `name` to query balances at any historical point.

> **Important**: The lexicographic sorting guarantee depends on the `protocolId` being zero-padded and numerically structured (e.g., `{blockNumber}/{txIndex}/{logIndex}`). This format is produced by the EVM blockchain connector, but it is **not enforced** by the asset manager API. The `protocolId` field on a transfer is an opaque string and supports multiple blockchain protocols. If transfers are created via the bulk upsert API with arbitrary protocol IDs, or originate from a non-EVM connector that uses a different format, the `name`-based ordering queries shown below may not produce chronologically correct results.

## Querying via the Asset Manager API[​](./index.md#querying-via-the-asset-manager-api "Direct link to Querying via the Asset Manager API")

### Get balance at a specific protocol ID[​](./index.md#get-balance-at-a-specific-protocol-id "Direct link to Get balance at a specific protocol ID")

To find the balance for an address at the exact block/transaction/event identified by a protocol ID, query balance changes where the `name` starts with that protocol ID:

```
POST /api/v1/namespaces/{ns}/bulk/query
```

```
{  "balanceChanges": {    "eq": [      { "field": "address", "value": "0x674a1ece17d8af4c077cbf6aeef26ac3ef1d1d32" }    ],    "startsWith": [      { "field": "name", "value": "000000145646/000000/000000/" }    ]  }}
```

The response includes `balanceBefore` and `balanceAfter` for that exact transfer event.

### Get balance at or before a specific point[​](./index.md#get-balance-at-or-before-a-specific-point "Direct link to Get balance at or before a specific point")

To find the most recent balance at or before a given protocol ID (the balance as of that block), sort descending and take the first result:

```
{  "balanceChanges": {    "eq": [      { "field": "address", "value": "0x674a1ece17d8af4c077cbf6aeef26ac3ef1d1d32" }    ],    "lte": [      { "field": "name", "value": "000000145646/000000/000000/999999" }    ],    "sort": ["-name"],    "limit": 1  }}
```

The `balanceAfter` field on the returned record is the balance at that point in time.

### Get full balance history in block order[​](./index.md#get-full-balance-history-in-block-order "Direct link to Get full balance history in block order")

```
{  "balanceChanges": {    "eq": [      { "field": "address", "value": "0x674a1ece17d8af4c077cbf6aeef26ac3ef1d1d32" }    ],    "sort": ["name"]  }}
```

## Querying via the Wallet Manager API[​](./index.md#querying-via-the-wallet-manager-api "Direct link to Querying via the Wallet Manager API")

The wallet manager exposes balance changes through account-scoped and asset-scoped endpoints. The asset manager's `name` field is mapped to `backendId` in the wallet manager response.

### Account balance changes query[​](./index.md#account-balance-changes-query "Direct link to Account balance changes query")

```
POST /api/v1/accounts/{accountId}/balancechanges/query
```

```
{  "startsWith": [    { "field": "backendid", "value": "000000145646/000000/000000/" }  ]}
```

### Asset balance changes query[​](./index.md#asset-balance-changes-query "Direct link to Asset balance changes query")

```
POST /api/v1/assets/{assetNameOrId}/balancechanges/query
```

```
{  "startsWith": [    { "field": "backendid", "value": "000000145646/000000/000000/" }  ]}
```

### Balance at or before a specific block[​](./index.md#balance-at-or-before-a-specific-block "Direct link to Balance at or before a specific block")

```
{  "lte": [    { "field": "backendid", "value": "000000145646/000000/000000/999999" }  ],  "sort": ["-backendid"],  "limit": 1}
```

The `balanceAfter` field in the response gives the balance at that point in time, formatted with the asset's decimal configuration.

## Field mapping reference[​](./index.md#field-mapping-reference "Direct link to Field mapping reference")

The wallet manager maps its fields to the asset manager before forwarding queries:

| Wallet Manager field | Asset Manager field | Description |
| --- | --- | --- |
| `time` | `created` | Timestamp of the balance change |
| `account` | `address` | The blockchain address |
| `backendid` | `name` | The protocol-ID-based identifier (`{protocolId}/{index}`) |
| `amount` | `amount` | The change amount (passed through) |

## How the name field is constructed[​](./index.md#how-the-name-field-is-constructed "Direct link to How the name field is constructed")

The balance change `name` is generated internally by the asset manager when a transfer is indexed:

```
{transfer.protocolId}/{balanceChangeIndex}
```

- `protocolId` comes from the blockchain event (typically `{blockNumber}/{txIndex}/{logIndex}`, zero-padded)
- `balanceChangeIndex` is `000000` for the subtract (sender) and `000001` for the add (receiver)

This format ensures lexicographic sorting matches chronological block order when the `protocolId` follows the zero-padded convention. The asset manager does not validate the format of `protocolId` so it is the responsibility of the indexing pipeline (connector and task) to produce sortable values for the historical query pattern to work correctly.
