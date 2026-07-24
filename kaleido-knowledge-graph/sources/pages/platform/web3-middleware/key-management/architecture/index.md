---
title: "Architecture"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/architecture
scraped_at: 2026-07-23T15:55:47.701Z
---

# Architecture

The key manager service offers a RESTful interface to manage keystore and key resources, and perform actions on keys in the platform.

A key is required to reside in a keystore before it can be used for signing. Once a keystore is created within a key manager, keys can then be created or discovered within that keystore.

Each keystore resource is backed by an instance of a signing implementation determined by the keystore type, also known as a **keystore provider**. The key manager service provides a number of pre-configured keystore provider implementations, each bound to a particular keystore type. They are technology specific implementations of a signing interface that offers the ability to:

- discover existing signing keys for use in the key manager
- create new signing keys in the underlying signing technology keystore provider
- perform sign actions with an identified key

> Note: Not all keystore types offer these capabilities. For more information on each of the supported keystore types see [Keystores](../keystores/overview/index.md).

[![Key manager architecture](../../../../../assets/docs.kaleido.io/platform/assets/images/keymanagerarchitecture-678fe48bb339f44f8198baeb2accdffd.png)](https://docs.kaleido.io/platform/assets/files/keymanagerarchitecture-678fe48bb339f44f8198baeb2accdffd.png/)

##

### Definitions[​](./index.md#definitions "Direct link to Definitions")

#### Key[​](./index.md#key "Direct link to Key")

A unique mapping within a keystore to a single piece of key material that resides in the associated keystore provider. A key can be thought of as a key mapping to a single piece of private key material that can be used for signing tasks.

A key has an optional **name** and a determined **index** to identify it at its hierarchical path in a keystore. It can also have optional **attributes** that may be used by a signing implementation for key resolution. Or purely for use as a mechanism for associating some helpful metadata about a key. When created each new key is automatically assigned the next available index by the key manager at that specific location in the keystore hierarchy

A key can be identified through the use of a `kld:///` [key URI](../keycreation/index.md#key-creation) syntax that accommodates a hierarchical path structure. The URI uniquely identifies a key in the scope of a single key manager service. This allows for a keystore/folder/subfolder..../key nesting where the meaning implied by each folder is determined by the administrator of the keystore in the key manager service.

All keys must have a immutable **key spec** upon creation. And for the majority of use cases a key must be identifiable in the Kaleido platform by a separate **public identifier** resource for the key.

For more details on **key spec** and **public identifier**, refer to [Naming of cryptographic concepts](../concepts/index.md).

#### Key handle[​](./index.md#key-handle "Direct link to Key handle")

The unique identifier for a piece of key material that is understood by the associated keystore provider for a keystore. Each key that exists must have a keyhandle identifying the associated private key material that is used for signing.

#### Folder[​](./index.md#folder "Direct link to Folder")

A construct that allows for the grouping and nesting of keys within a keystore. It has a **name** and a determined **index** to identify it at its hierarchical path, and optionally a reference to an existing parent folder when it is a sub-folder. When created each new folder is automatically assigned the next available index by the key manager at that specific location in the keystore hierarchy.

#### Key constructor[​](./index.md#key-constructor "Direct link to Key constructor")

An administrator can optionally implement a function to dynamically augment key creation API requests for an individual keystore, before reaching the signing implementation. That function is referred to as a [key constructor](../keycreation/index.md#key-constructors).
