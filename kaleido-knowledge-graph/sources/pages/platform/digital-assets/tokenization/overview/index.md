---
title: "Tokenization"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/overview
scraped_at: 2026-07-23T15:53:55.104Z
---

# Tokenization

Kaleido's tokenization provides the ability to manage digital asset holdings through a curated API covering asset definitions, wallet identities, accounts, operations, and transfers, including omnibus wallet structures for managing pooled assets at scale.

The tokenization layer is built around a structured data model that correlates on-chain events with off-chain business data, giving teams a comprehensive and queryable view of their asset universe without having to build custom indexing infrastructure.

Kaleido's asset manager service provides a highly efficient and flexible model for tracking assets of all kinds, leveraging a combination of on- and off-chain information. It also includes rich policy and task automation capabilities and reliable event streaming, allowing for a variety of choices in implementing business logic within the platform or in integrated systems.

The core components of the Kaleido Asset Manager are listed below:

### Data model[​](./index.md#data-model "Direct link to Data model")

The data model is the core of the Asset Manager, providing a structured and performant system for representing assets across one or many chains. It defines the canonical types — assets, collections, pools, NFTs, transfers, and balance changes — that all other components build on.

You can learn more in the [Data model documentation](../datamodel/index.md).

### Indexing[​](./index.md#indexing "Direct link to Indexing")

Indexing connects the data model to the blockchain. The Asset Manager subscribes to on-chain events and attributes them to the correct assets and accounts automatically, supporting ERC-20, ERC-721, ERC-1155, ERC-1400, and Canton contract standards.

You can learn more in the [Indexing documentation](../indexing/index.md).

### Data query[​](./index.md#data-query "Direct link to Data query")

The query layer exposes the indexed data model through a rich API, allowing balance lookups, transfer history, cross-chain asset views, and custom filtering — without building custom indexing infrastructure.

You can learn more in the [Data query documentation](../query/index.md).

### Reporting[​](./index.md#reporting "Direct link to Reporting")

Reports build on the indexed data model to give end users a clean interface for querying and exporting the information that matters to their business processes, compliance requirements, and audit trails.

You can learn more in the [Reporting documentation](../reporting/index.md).

### Automation & policies[​](./index.md#automation--policies "Direct link to Automation & policies")

The Asset Manager includes a built-in automation and policy engine for building event-driven workflows. Listeners feed triggers, triggers invoke tasks, and tasks can orchestrate policy checks, connector operations, transaction signing, and arbitrary API calls. Policies are authored in the Rego language and can enforce any assertion over your data — KYC lists, circulation limits, issuance conditions, and more.

You can learn more in the [Automation & policies documentation](../automation/overview/index.md).

### Detailed architecture diagram[​](./index.md#detailed-architecture-diagram "Direct link to Detailed architecture diagram")

[![Asset Management Service](../../../../../assets/docs.kaleido.io/platform/assets/images/asset_tokenization_overview-3f984e24ab15f5e05696a41f6f943bfe.jpg)](https://docs.kaleido.io/platform/images/asset_tokenization_overview.jpg/)
