---
title: "Data model"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/datamodel
scraped_at: 2026-07-23T15:53:51.958Z
---

# Data model

The data model of the asset management service provides a high performance, customizable data store for runtime and reporting data on all your assets, across all your chains.

[![Asset Data Model](../../../../../assets/docs.kaleido.io/platform/assets/images/asset_manager_data_model-0e7343765cdb999282724b913b5f0934.png)](https://docs.kaleido.io/platform/images/asset_manager_data_model.png/)

### Base objects[​](./index.md#base-objects "Direct link to Base objects")

A deliberately high level set of objects are provided, which have been refined by application to many industry use cases and on-chain token standards. The model provides objects that are flexible enough to map to an unlimited range of uses cases, but opinionated enough to provide standardization and optimization of common pain points.

Detailed descriptions of each object type are provided in [the Reference section](../reference/datamodel/asset/index.md).

### Modularity and Extensibility[​](./index.md#modularity-and-extensibility "Direct link to Modularity and Extensibility")

Because the platform is not opinionated on the use of any one set of smart contracts or blockchains, the core design principals of the architecture are:

- Extensibility: All use cases should be able to be built upon these basic structures
- Modularity: Templates and samples are provided as starters for individual token standards, and policies and privacy patterns can mixed, matched and extended as your own on-chain smart contract design evolves

This leads each object type to have some very important common points of extensibility.

### Info[​](./index.md#info "Direct link to Info")

Each object type has an `info` property where you can store any structured `JSON` data, with any level of nesting.

So while there are a number of built-in fields intended for common usage, you are not limited to these.

### Labels[​](./index.md#labels "Direct link to Labels")

It is very important to be able to perform fast index-optimized queries against a data model, and to be able to express relationships and organization that is beyond the simple relationships modelled by default.

For this the `labels` property is provided on every object, to provide `key=value` pairs that can be queried with high efficiency, using all of the same string filter semantics available on the API for first-class object fields.
