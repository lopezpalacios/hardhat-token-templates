---
title: "NFT"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/nft
scraped_at: 2026-07-23T15:54:00.120Z
---

# NFT

A Non-fungible Token (NFT) is an on-chain representation of uniqueness, and ownership.

At any given time we recommend that an [asset](../asset/index.md), once issued digitally, has exactly one `active` NFT to represent it.

> The platform enforces that a maximum of one `active` NFT exists per asset. When an NFT is created or updated as `active: true` (the default on create or replace), all other NFTs are set to `active: false`.

You might use multiple other non-active NFTs under a single asset to track other unique items that do not justify their own asset. For example, in certain circumstances you might assign NFTs to documents or contracts associated with the asset.

There are also cases where you need to orchestrate the replacement of the active NFT, with another active NFT for an asset. An example is a cross-chain transfer of an asset.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ant:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "nft1",    "displayName": "NFT 1",    "description": "My example NFT",    "info": {        "any": "data"    },    "standard": "ERC-1155",    "tokenIndex": "1020304",    "uri": "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi",    "firefly": {        "namespace": "ff1"    },    "active": true,    "asset": null,    "address": "0x81f46057aE935AED96DaF2B777609f3be97ebB26",    "labels": {        "label1": "value1",        "label2": "value2"    },    "qualifiedName": "0x81f46057aE935AED96DaF2B777609f3be97ebB26/nft1"}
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
| `standard` | Optionally specify the standard the NFT conforms to, such as ERC-721 | `string` |
| `tokenIndex` | An index identifier of the individual NFT within the containing contract/collection | `string` |
| `uri` | The URI associated with the NFT | `string` |
| `firefly` | The Hyperledger FireFly referenced entry | [`NFTFFLinks`](./index.md#nftfflinks) |
| `active` | Whether this is the currently active NFT for the asset | `bool` |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `address` | The address that the item is associated with | `string` |
| `addressId` | The ID of the address the item is associated with | [`KID`](../../simpletypes/index.md#kid) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
| `qualifiedName` | The qualified name of this NFT, scoped to its parent address | `string` |

## NFTFFLinks[​](./index.md#nftfflinks "Direct link to NFTFFLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `namespace` | The FireFly namespace | `string` |
