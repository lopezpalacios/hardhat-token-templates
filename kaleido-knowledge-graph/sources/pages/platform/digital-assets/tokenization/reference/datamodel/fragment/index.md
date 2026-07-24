---
title: "Fragment"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/fragment
scraped_at: 2026-07-23T15:53:59.396Z
---

# Fragment

Fragments track unique indivisible units of value, data, or confidential pinned data.

They are designed for use in an Unspent Transaction Output (UTXO) model.

In such models value is not tracked on-chain as a single numeric balance of each wallet, but rather as a set of indivisible [Fragments](./index.md) of value. A [Transfer](../transfer/index.md) in this case "spends" old fragments, and generates new ones with new ownership. Hence the term "transaction output", as the only value that exists in the system is the outputs of previous transactions.

In such a model, the only way to determine how much value is owned by any given wallet, is to track the existence of all UTXOs that are owned by that wallet.

### A UTXO wallet[​](./index.md#a-utxo-wallet "Direct link to A UTXO wallet")

Indexing of value in a UTXO model is even more important than in an account-based model, as the blockchain is not able to directly answer the question of how much value is available.

When spending value, it is necessary to construct transactions that spend enough value to fulfill the transaction, and conform to the total conservation of value rules of the chain. So "coin selection" of the right UTXOs within the wallet is necessary using an off-chain index.

In a UTXO model, what generally is referred to as a "wallet" is actually a partial or full index of the chain to provide an efficient data store for assembling transactions.

In a sophisticated enterprise scenario working across multiple wallets in an ecosystem, the management of this index in a performant and reliable way is critical.

### Confidential UTXO models[​](./index.md#confidential-utxo-models "Direct link to Confidential UTXO models")

In some cases the visibility of the distributed ledger is considered too broad to allow all data involved in transactions to be written in a way that it is visible to all parties involved in the ledger.

In these cases a UTXO model can be a powerful tool to represent the individual inputs and outputs of a transaction in a masked way, where the data is held confidentially on a need-to-know basis.

Different parties in the distributed ecosystem might have different visibility to the data associated with the transactions.

The data model of the indexer handles multiple privacy models for how that data might be exchanged, the detail of which are beyond the scope of this reference section. Common models include:

- Business transaction scoped trees of data
- All parties require seeing all data up to the root of the tree to trust a transaction
- Validating and non-validating notary models
- Transaction outputs are only trusted when validated by a trusted authority for that data that sees all history
- When using an EVM-based blockchain, EIP-712 is a powerful tool to provide notary validation assurance
- EIP-712 is built into the Asset Manager service and Kaleido Key Management service
- Zero Knowledge Proof (ZKP) based models
- Advanced cryptography is used to prove transactions conform to the rules of the ecosystem, while masking the data
- Also possible with account-based models

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "afg:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "fragment1",    "displayName": "Fragment 1",    "description": "My example UTXO",    "info": {        "any": "data"    },    "value": "12345",    "valueMasked": false,    "valueReference": "4189a1c8948f1adc03144595edfbe71bd94656389e5d645c798db24ebc5c1c19",    "asset": null,    "address": "0x81f46057aE935AED96DaF2B777609f3be97ebB26",    "labels": {        "label1": "value1",        "label2": "value2"    },    "qualifiedName": "0x81f46057aE935AED96DaF2B777609f3be97ebB26/fragment1"}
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
| `value` | Numeric value associated with the fragment | `string` |
| `valueMasked` | True if the fragment is masked, such that the data is not yet available | `bool` |
| `valueReference` | Optional content reference for the value itself if masked on-chain (could be a simple hash) | `string` |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `address` | The address that the item is associated with | `string` |
| `addressId` | The ID of the address the item is associated with | [`KID`](../../simpletypes/index.md#kid) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
| `qualifiedName` | The qualified name of this fragment, scoped to its parent address | `string` |
