---
title: "Indexing"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/indexing
scraped_at: 2026-07-23T15:53:53.581Z
---

# Indexing

Almost all use cases involving a blockchain require a fast, efficient data store that is updated as transactions of interest on the blockchain are confirmed. This data store does not replace the blockchain as the source of truth, but instead augments it with capabilities that the blockchain node runtimes are deliberately not optimized for:

- Fast indexed query of current data synchronized from the blockchain
- Blockchain smart contracts can provide functions to query state, but complex queries require complex on-chain logic to filter data appropriately
- An off-chain data store provides linkage between the off-chain application and the on-chain source of truth
- A "Block Explorer" is a very common example of such an off-chain index, but is not optimized with an understanding of the unique data model of each smart contract
- Historical reference, audit records, and report generation
- Blockchains record every change in state in their DLT, but provide very limited historical query support
- The primary programming model of every blockchain is instead **event-driven** - the on-chain smart contract emits events, designed for off-chain indexing
- The off-chain system of record can store all of these events, with the business object relationships required to allow historical query

### Automated indexing in the Asset Manager[​](./index.md#automated-indexing-in-the-asset-manager "Direct link to Automated indexing in the Asset Manager")

In order to maintain this data store, reliable indexing engines are needed to maintain and update these transaction records with an appropriate amount of metadata to reconcile what asset(s) or external business workflows the transactions are relevant to.

Indexing Tasks in the Asset Manager provide the tools both for the efficient processing of raw blockchain events, and for the mapping those blockchain constructs into a high-context model of what they represent in terms of "assets" and business value.

Indexing Tasks are triggered by Listeners in the Asset Manager which feed data from on-chain transactions into a composable workflow that has embedded logic to read, enrich and filter data prior to writing it into the off-chain data store.

Indexed Transactions and their enriched data fields are stored in the [Data Model](../datamodel/index.md), which provides a highly performant, queryable interface to supply blockchain data, balances and more to your application(s).

[![Indexing](../../../../../assets/docs.kaleido.io/platform/assets/images/am_indexing-8820dd5e6aae829d892760c613f3d114.png)](https://docs.kaleido.io/platform/images/am_indexing.png/)

### Indexing for any smart contract[​](./index.md#indexing-for-any-smart-contract "Direct link to Indexing for any smart contract")

The aforementioned Data Model contains a set of extensible base objects, which you can map to the structure of your smart contract. There is no one-size-fits-all approach here, as each smart contract is unique.

We encourage the use of standards such as ERC-20, ERC-721, ERC-1155, and ERC-14xx to be used as a base for your design. Toolkits like [OpenZeppelin](https://www.openzeppelin.com/) provide robust reference implementations of many of these, and often describe the way to use them in a modular fashion. Starter logic for indexing many of these common standards can be found in the [Recipes](../../../using-the-platform/recipes/indexing/overview/index.md) section.

Regardless of how your smart contract starts and evolves, you will then need to think about the right way to model the data off-chain in a way that meets the needs of your application and reporting. This usually entails linking the indexed items (addresses, pools, NFTs, and fragments) to the data model items (assets, data, and collections) in a way that is meaningful for your use case.

> Learn more about the modular and extensible [Data model](../datamodel/index.md) of the Asset Manager

### Enriching events through indexers[​](./index.md#enriching-events-through-indexers "Direct link to Enriching events through indexers")

The most important part of any contract standard is the **events** that are defined by that standard. These events provide the stream of triggers and data that update your data model.

For example in ERC-20 and ERC-721, the `Transfer` event is the most important part of the standard. One of these events is emitted every time a balance is changed off chain, and the details of the event includes enough information to re-produce the effect of that transfer off-chain.

However, for efficiency these events do not include all the data in every event. Where data has already been emitted in previous events, or is available as reference static information by querying the smart contract itself, the events generally omit them.

So, there are cases where an event needs to be enriched before you can make the decision on how to update the data model from it.

This enrichment is enabled on the platform through a combination of event listeners, data referenced from the asset model and indexing tasks which enforce composable indexing logic and triggers to meet the needs of your use case. You are left with a reliable off-chain data store containing the most recent state derived from your smart contracts across chain(s).

### Bulk upsert semantics[​](./index.md#bulk-upsert-semantics "Direct link to Bulk upsert semantics")

Considering the above, in order to provide high performance indexing, the Asset Manager allows many objects to be created-or-updated in bulk operations that avoid many back-and-forth operations between the indexing logic and the data store.

The **bulk upsert** API and task step takes arrays of business objects, each with an instruction on how to efficiently handle the case that the object already exists in the database.

This powerful construct allows you to update objects sequentially from multiple events, and/or multiple API interactions into the service.

The end result on a single object can be additive, so that events processed with minimal base information can assert the existent of objects without overwriting fields that have been already set by previous events.

The options for each object you supply in a bulk upsert operation are as follows:

#### `create_or_replace`[​](./index.md#create_or_replace "Direct link to create_or_replace")

If the object does not exist, it is created.

If the object already exists all fields on the object are overridden - including `null` values.

*This is the semantic used by the `PUT` APIs if you create an individual object, and the **default** for bulk upsert operations.*

> Note that `labels` are treated specially, and will not be deleted if an existing label is omitted in a `create_or_replace` operation (although an empty `""` will overwrite and existing label).

#### `create_or_update`[​](./index.md#create_or_update "Direct link to create_or_update")

If the object does not exist, it is created.

If the object already exists, then only fields specified in the upsert will be updated. Any `null` or omitted fields are left unchanged.

Use this to set a subset of fields in on piece of indexing logic, where other fields are owned by other index handlers or API interactions.

> Note that the `info` section is treated as a single field, and will be replaced in its entirety if supplied.

#### `create_or_ignore`[​](./index.md#create_or_ignore "Direct link to create_or_ignore")

If the object does not exist, it is created.

If the object already exists, then it will not be changed.

Use this to set default fields for an object that might be edited outside of the core indexing logic.

> Note that `labels` are treated specially, and will still be updated if supplied with this option.

#### `create_only`[​](./index.md#create_only "Direct link to create_only")

If the object does not exist, it is created.

If the object already exists, then the whole request will fail with `409 Conflict`.

*This is the semantic used by the `POST` APIs if you create an individual object.*

#### `update_only`[​](./index.md#update_only "Direct link to update_only")

If the object does not exist, then the whole request will fail with an error.

If the object already exists, then the same update rules apply as described in `create_or_update` above.

*This is the semantic used by the `PATCH` APIs if you create an individual object.*
