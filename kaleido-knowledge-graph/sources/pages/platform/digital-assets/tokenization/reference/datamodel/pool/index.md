---
title: "Pool"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/pool
scraped_at: 2026-07-23T16:09:23.486Z
---

# Pool

A fungible pool of value.

```
Pools - fungible partitions of tradable value    │    ├─ Transfers - a transaction (usually on-chain) that results in an ownership change    │    │    │    └─ Balance changes - tracks current and historical balances    │    └─ Fragments - UTXO based models
```

### Account-based models[​](./index.md#account-based-models "Direct link to Account-based models")

The simplest example of a pool is a simple fungible token in an EVM account based model like ERC-20. Here there is a supply of tokens that is minted or burned, and the logic of the smart contract ensures that no value is ever lost or spent twice (total conversation of value).

At any given time the smart contract tracks an amount of value owned by each wallet that has a balance.

The index data model for a pool not only tracks the current value, but all historical balance changes so that you can see the trading history of the pool. This information is stored in the distributed transaction ledger (DLT) of the blockchain, but not in a way that is easy to query. By capturing all of the result of these on-chain [Transfer](../transfer/index.md) events in an efficient off-chain database as [Balance Change](../balancechange/index.md) records it becomes fast and efficient to query the history and audit trail of transfers.

### UTXO-based models[​](./index.md#utxo-based-models "Direct link to UTXO-based models")

The alternative way to model a fungible value pool is using an Unspent Transaction Output (UTXO) model.

In this case, the value is not tracked on-chain as a single numeric balance of each wallet, but rather as a set of indivisible [Fragments](../fragment/index.md) of value. A [Transfer](../transfer/index.md) in this case "spends" old fragments, and generates new ones with new ownership. Hence the term "transaction output", as the only value that exists in the system is the outputs of previous transactions.

Fragments have sub-types of masked and un-masked, depending on whether a layer of data privacy is being used to hide sensitive information about the transaction from the blockchain.

See [Fragments](../fragment/index.md) for more information.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "apl:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "pool1",    "displayName": "Pool 1",    "description": "My example fungible pool",    "info": {        "any": "data"    },    "standard": "ERC-20",    "firefly": {        "namespace": "ff1"    },    "asset": null,    "address": "0x81f46057aE935AED96DaF2B777609f3be97ebB26",    "labels": {        "label1": "value1",        "label2": "value2"    },    "qualifiedName": "0x81f46057aE935AED96DaF2B777609f3be97ebB26/pool1"}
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
| `standard` | Optionally specify the standard the fungible pool conforms to, such as ERC-20 | `string` |
| `firefly` | The Hyperledger FireFly referenced entry | [`PoolFFLinks`](./index.md#poolfflinks) |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `address` | The address that the item is associated with | `string` |
| `addressId` | The ID of the address the item is associated with | [`KID`](../../simpletypes/index.md#kid) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
| `qualifiedName` | The qualified name of this pool, scoped to its parent address | `string` |

## PoolFFLinks[​](./index.md#poolfflinks "Direct link to PoolFFLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `namespace` | The FireFly namespace | `string` |
| `api` | Optional reference to a FireFly API to interact with the pool | `string` |
