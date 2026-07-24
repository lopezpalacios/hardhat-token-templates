---
title: "Balance Change"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/balancechange
scraped_at: 2026-07-23T15:53:59.114Z
---

# Balance Change

A balance change records an addition (credit in the case of a financial token transfer), or subtraction (debit) of an amount to a particular wallet address.

Balance changes cannot be created directly, but instead are created as part of creation of a [Transfer](../transfer/index.md).

Each balance change is scoped to:

- A single address
- A single [pool](../pool/index.md), [NFT](../nft/index.md) or [Fragment](../fragment/index.md)

The balance changes are added in-order to the database, and automatically calculate the `balanceAfter` for the address within the pool, NFT or Fragment.

As a result you can query the most recent entry to determine the currently indexed balance for an address, within a given scope. As long as the indexer is up-to-date with the transactions from the chain, then this balance reflects the latest balance on-chain.

> You must ensure that all transactions for a given pool, NFT or Fragment are indexed by the same indexing handler (FireFly subscription for example).

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "abc:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "asset": null,    "parent": {        "type": "pool",        "ref": "apl:vwxyz98765"    },    "transfer": "atf:vwxyz98765",    "name": "000000000346/000000/000000/000123",    "address": "0xe37a6f847682c9f364f98cb3b6E12E44fa8d07dB",    "operation": "add",    "amount": "12345",    "balanceBefore": "10000",    "balanceAfter": "22345"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `parent` | The parent nft or pool | [`TransferParent`](./index.md#transferparent) |
| `transfer` | The transfer that caused this balance change | [`KID`](../../simpletypes/index.md#kid) |
| `name` | Name of the transfer is generated from the protocolId of the transfer, and the index of the change within it | `string` |
| `address` | The owning address of the balance | `string` |
| `operation` | The change operation performed on the balance by this change (add/subtract) | `"add"` `"subtract"` |
| `amount` | The numeric amount of the change to make to the balance | [`FFBigInt`](../../simpletypes/index.md#ffbigint) |
| `balanceBefore` | The balance before the change | [`FFBigInt`](../../simpletypes/index.md#ffbigint) |
| `balanceAfter` | The balance after the change | [`FFBigInt`](../../simpletypes/index.md#ffbigint) |

## TransferParent[​](./index.md#transferparent "Direct link to TransferParent")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the parent (nft/pool) | `"nft"` `"pool"` |
| `ref` | The ID or name of the parent in the asset data model | [`DataModelReference`](./index.md#datamodelreference) |

## DataModelReference[​](./index.md#datamodelreference "Direct link to DataModelReference")

String locator for another object in the data model - may be a name or KID.
