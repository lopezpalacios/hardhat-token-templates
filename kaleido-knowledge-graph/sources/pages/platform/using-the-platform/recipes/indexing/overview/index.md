---
title: "Asset indexing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/indexing/overview
scraped_at: 2026-07-23T15:54:44.136Z
---

# Asset indexing

On and off chain data relating to an asset is indexed in a single place to allow flexible and efficient query and reporting.

![asset indexing](../../../../../../assets/docs.kaleido.io/platform/assets/images/asset-indexer-252050e0b659e59f0102874917dea015.png)

- Data change events are captured from blockchain, public off-chain storage and private data stores / core systems.
- Events are correlated and aggregated to compile an index.
- Index can be queried to produce up-to-date views and historic reports relating to the state of the asset and activity related to it.
- Index can be used as input to automation tasks and policy decisions.

<details>
<summary>Good for</summary>

- Indexing token pools
- Tracking transfers and balances
- Account model for ownership
- UTXO model for ownership
- Token standards or custom asset contracts

</details>

<details>
<summary>Works well with</summary>

- Policy rules evaluation

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Blockchain listener

</details>

<details>
<summary>Consider alternatives if</summary>

- Only need to index raw blockchain transactions / blocks, then consider block indexer

</details>

## Variations[​](./index.md#variations "Direct link to Variations")

The asset indexing recipe is implemented in different ways depending on the nature of the asset being indexed. The following variations of this recipe are appropriate for common token standards:

- [ERC-20 indexing](../erc20-indexing/index.md) fungible token
- [ERC-721 indexing](../erc721-indexing/index.md) non-fungible token
- [ERC-1155 indexing](../erc1155-indexing/index.md) multi-token
- [ERC-1400 indexing](../erc1400-indexing/index.md) security token
- [Canton contract indexing](../canton-indexing/index.md) DAML contracts including standard tokens such as CIP-56
