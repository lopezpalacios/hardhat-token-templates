---
title: "Asset"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/asset
scraped_at: 2026-07-23T15:53:58.138Z
---

# Asset

Assets are the most important object in the Asset Manager's data model and are entirely composable across different asset types and smart contract standards.

The following are core principles of Assets in the Asset Manager:

1. Assets are mapped to a store of on-chain value that can be fungible, non-fungible, semi-fungible or some form of obscured value, such as those found in a UTXO model.
2. Assets can have data attributed to them, whether that be backed by a shared storage service such as IPFS or some private data store, such as the private data manager of Hyperledger FireFly.
3. Assets have a history of on and off-chain events attributed to them which form the current state of the asset, which includes transfer events used to calculate balances.

Regarding the data model, an Asset is a singular item, and all on-chain constructs that represent state and value are contained within an asset in the data model.

```
Asset - optionally linked to a collection  │  ├─ Pools - fungible partitions of tradable value  │    │  │    ├─ Transfers & balance changes - movement of fungible value  │    │  │    └─ Fragments - UTXO based stores of value  │  ├─ NFTs - an on-chain construct for the unique asset  │    │  │    └─ Transfers & balance changes - transfer of ownership  │  └─ Data - managed off-chain and referenced by content (hash)
```

The flexbility of Assets in the Data Model opens the door to a variety of different patterns for tracking the value of your digital assts.

**In some cases you will have a small number of assets, with a large number of child resources:**

For example indexing an ERC-20 token - you would create a single `asset`, with a single [pool](../pool/index.md) of fungible value, containing all the [transfers](../transfer/index.md), and [balance changes](../balancechange/index.md).

**In other cases you will have a large number of assets, with a small number of child resources:**

For example indexing a simple ERC-721 contract - you would create a large number of `assets`, one for each [NFT](../nft/index.md), and group them inside a [collection](../collection/index.md).

As your use case evolves, the flexible model allows you to grow and combine the constructs:

A sophisticated tokenized security might be a single `asset`, with many documents pinned as [data](../data/index.md), using an [NFT](../nft/index.md) to track the uniqueness on-chain, with many [pools](../pool/index.md) of value being traded with different trading rules. The on-chain constructs might use multiple token standards, such as ERC-14XX standards, as well as bespoke logic and on-chain/off-chain policies.

> Note that your asset does not need to start off on-chain, you can model the entire pre-issuance workflow for your assets in the data model before creating your first on-chain construct.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ast:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "asset1",    "displayName": "Asset 1",    "description": "My example asset",    "info": {        "any": "data"    },    "collection": "aco:vwxyz98765",    "labels": {        "label1": "value1",        "label2": "value2"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | Name/identifier used for efficient creation and update of the object. Must be unique within the object scope. Must contain only safe characters. Cannot change | `string` |
| `displayName` | Optional display name for the object. Supports any characters, can be changed after creation and does not need to be unique | `string` |
| `description` | Optional description of the object | `string` |
| `info` | Additional JSON info to store. Not indexed. Filter fields should be additionally stored as labels for efficient query | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `collection` | Optional collection containing the asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
