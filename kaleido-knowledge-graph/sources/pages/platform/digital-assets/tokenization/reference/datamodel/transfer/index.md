---
title: "Transfer"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/transfer
scraped_at: 2026-07-23T15:54:01.420Z
---

# Transfer

A transfer models an on-chain transaction that results in the change of ownership of some form of value.

> A transfer is special object in the model, as it orchestrates the creation and mathematical processing of [Balance Changes](../balancechange/index.md).

You can construct a list of balance changes manually within a transfer, or allow that list to be determined automatically by the `from`, `to` and `amount` top-level fields of the transfer object.

If you have more sophisticated idempotent logic you need to orchestrate in careful order off-chain, then you should look at creating [Events](../../events-activities/activityevent/index.md) from your indexing logic and using [Activities](../../events-activities/activity/index.md) to group together processing.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "atf:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "protocolId": "000000000346/000000/000000",    "displayName": "Transfer 1",    "description": "My example transfer",    "info": {        "any": "data"    },    "type": "transfer",    "from": "0x74f9011a39337BCD3fAb2A7b7942b6a99bad5a68",    "to": "0xe37a6f847682c9f364f98cb3b6E12E44fa8d07dB",    "amount": "12345",    "firefly": {        "namespace": "ff1",        "blockchainEvent": "a758836a-625d-48b5-b2db-5908d28884d9"    },    "transactionHash": "0x35de174095d1e4b2ea4439363fe337ef637e306eef87fb4e231bfa93f99d3482",    "asset": null,    "parent": {        "type": "pool",        "ref": "apl:vwxyz98765"    },    "labels": {        "label1": "value1",        "label2": "value2"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `protocolId` | Unique identifier that represents the on-chain sequence / location of this transfer | `string` |
| `displayName` | Optional display name for the object. Supports any characters, can be changed after creation and does not need to be unique | `string` |
| `description` | Optional description of the object | `string` |
| `info` | Additional JSON info to store. Not indexed. Filter fields should be additionally stored as labels for efficient query | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `type` | The sub-type of the transfer (mint/burn/transfer) | `"mint"` `"burn"` `"transfer"` |
| `signer` | The address that signed the transaction that initiated the transfer | `string` |
| `from` | The source address of the transfer, from which the balance will be removed | `string` |
| `to` | The target address of the transfer, to which the balance will be transferred | `string` |
| `amount` | Numeric amount of the transfer | [`FFBigInt`](../../simpletypes/index.md#ffbigint) |
| `firefly` | The Hyperledger FireFly referenced entry | [`TransferFFLinks`](./index.md#transferfflinks) |
| `transactionHash` | On-chain transaction reference for the transfer | `string` |
| `balanceChanges` | Array of balance changes to generate from this transfer. Auto generated from the from/to/amount information if no array is supplied | [`BalanceChangeInput\[\]`](index.md#balancechangeinput) |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `parent` | Reference to the parent that this transfer is associated with | [`TransferParent`](./index.md#transferparent) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |

## TransferFFLinks[​](./index.md#transferfflinks "Direct link to TransferFFLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `namespace` | The FireFly namespace | `string` |
| `blockchainEvent` | Optional reference to the UUID of a FireFly blockchain event that pinned the data | [`UUID`](../../simpletypes/index.md#uuid) |

## BalanceChangeInput[​](./index.md#balancechangeinput "Direct link to BalanceChangeInput")

| Field Name | Description | Type |
| --- | --- | --- |
| `address` | The owning address of the balance | `string` |
| `operation` | The change operation performed on the balance by this change (add/subtract) | `"add"` `"subtract"` |
| `amount` | The numeric amount of the change to make to the balance | [`FFBigInt`](../../simpletypes/index.md#ffbigint) |

## TransferParent[​](./index.md#transferparent "Direct link to TransferParent")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the parent (nft/pool) | `"nft"` `"pool"` |
| `ref` | The ID or name of the parent in the asset data model | [`DataModelReference`](./index.md#datamodelreference) |

## DataModelReference[​](./index.md#datamodelreference "Direct link to DataModelReference")

String locator for another object in the data model - may be a name or KID.
