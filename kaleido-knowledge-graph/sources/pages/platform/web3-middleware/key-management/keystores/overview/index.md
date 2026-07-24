---
title: "Keystores"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/overview
scraped_at: 2026-07-23T15:55:52.445Z
---

# Keystores

Keys that are used for signing must reside in a resource known as a keystore. Once a keystore is created within a key manager, keys must be exist within a keystore before they can be used for signing.

The Kaleido platform supports multiple different types of keystore. For more details on these key management options please refer to their relevant documentation:

- [AWS CloudHSM](../awscloudhsm/index.md)
- [AWS KMS](../awskms/index.md)
- [Azure Key Vault](../azurekeyvault/index.md)
- [Fireblocks](../fireblocks/index.md)
- [Google Cloud Key Management](../gcpkms/index.md)
- [HashiCorp Vault](../hashicorp/index.md)
- [HD wallet](../hdwallets/index.md)
- [Kaleido keystore](../kaleido-keystore/index.md)
- [Remote module](../remotemodule/index.md)

## Keystores in the key manager service[​](./index.md#keystores-in-the-key-manager-service "Direct link to Keystores in the key manager service")

The key manager service offers a finite set of different keystore types that are a technology specific implementation of the platform's signing interface. They are also known as a **keystore provider**. Typically each of these keystore types offer the ability to:

- Discover or list existing signing keys
- Create new signing keys
- Perform signing with a signing key

There are two fundamentally different modes of operation depending on the type of the keystore.

### Direct mapping (1:1)[​](./index.md#direct-mapping-11 "Direct link to Direct mapping (1:1)")

Every signing key in the keystore represents exactly one piece of key material that exists somewhere in some keystore provider. A keystore that uses direct mapping is responsible for managing the relationship between a key in the key manager service and the associated external key material. Furthermore:

- this is the only mode of operation that supports **in-key-store** signing, where signing is performed outside the keystore provider (for example in the backing remote HSM where the private key material resides).
- this is the only mode of operation that supports discovery of existing keys.
- where applicable it is strongly encouraged to consider the keystore provider the source of truth for all attributes about a key.

### Key derivation (Many:1)[​](./index.md#key-derivation-many1 "Direct link to Key derivation (Many:1)")

Multiple keys in the keystore can be derived from a single piece of key material in the keystore provider. A keystore that uses key derivation is responsible for implementing a key derivation scheme in its layer such as [BIP32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki). Furthermore:

- the keys in the keystore are the source of truth for the relationship between the keys (and potential key paths) used by an application to instruct the resolution of a key, and indexes that provide the ability to recreate that key material. If those mappings are lost, the navigation instructions to find those key materials are also lost.
- the `index` of folders and keys in the keystore are intended ONLY for use in key derivation scenarios.
- any attributes about a key provide a source of reference information, that is not limited by the capabilities of the associated keystore provider.

> Note: A keystore folder does not have attributes nor is there a resource known as a folder constructor.

### Keystore discovery[​](./index.md#keystore-discovery "Direct link to Keystore discovery")

When you create a keystore you can optionally provide key discovery configuration as a mapping of key specs to public identifier types that are supported by the keystore provider. This configuration functions as the set of key spec and public identifiers to attempt to discover and create as part of a keystore discover request.

A keystore discover request can be performed for keystore types that support it by sending a `POST` request to the `/api/v2/keystores/{keystore}/discover` key manager service API. The request will instruct the keystore provider for the keystore to perform the following actions:

- For each key spec entry in the configuration:
- query for all keys of that spec type
- create a new key in the keystore that is a mapping to the key that was discovered in the associated keystore provider
- then for each public identifier type listed for that key spec:
- create a public identifier of that type associated with the just created key

When calling the discover API route you can optionally provide a mapping of key specs to public identifier types (in the same format as keystore key discovery configuration) in the request body. The precedence of which configuration will be used for a discover call is:

- if a public identifier map is provided in the request then that takes precedence over any discovery configuration for the keystore
- if no map is provided provided then fallback to use the discovery configuration for the keystore
- if neither exist then no keys will attempted to be discovered

Example of a request body for to a keystore of type `gcpKms` (Google Cloud Key Management):

```
{  "publicIdentifiersMap": {    "secp256k1": ["address_ethereum", "address_ethereum_checksum"],    "secp256r1": []  }}
```

Would attempt to discover keys of spec:

- `secp256k1` - then create public identifiers of types `address_ethereum` and `address_ethereum_checksum` for each discovered key
- `secp256r1`

#### Further details on the behaviour of the keystore discover API[​](./index.md#further-details-on-the-behaviour-of-the-keystore-discover-api "Direct link to Further details on the behaviour of the keystore discover API")

- the list of discovered keys will be in created in a natural order that is deterministic and defined by the keystore provider
- if the keystore is configured with a [key constructor](../../keycreation/index.md#key-constructors), keys are created without the key constructor being evaluated
- for each discovered key, a new key will only be created if it does **not** yet already exist in the keystore
- for each public identifier that attempts to be created for a newly discovered key, it will only be created if the value and type of that public identifier does **not** yet already exist in the key manager service (not just the keystore)
- discovery only results in the creation of new keys, it does not delete existing keys even when that key is no longer in the list discovered by the keystore's associated keystore provider
- discovery will not go and create any missing public identifiers for keys that already exist

### Summary of keystore type behaviour[​](./index.md#summary-of-keystore-type-behaviour "Direct link to Summary of keystore type behaviour")

The table below summarises the capability of all keystore types in the platform followed by additional details for each type.

| Type | Mode | Supports key creation | Signing support | Can discover existing keys |
| --- | --- | --- | --- | --- |
| [AWS Cloud HSM](../awscloudhsm/index.md#key-creation) | Direct mapping | No | Full | Yes |
| [AWS Key Management Service](../awskms/index.md#key-creation) | Direct mapping | No | Full | Yes |
| [Azure Key Vault](../azurekeyvault/index.md#key-creation) | Direct mapping | No | Full | Yes |
| [Fireblocks](../fireblocks/index.md#key-creation) | Direct mapping | Yes | Full | Yes |
| [Google Cloud Key Management](../gcpkms/index.md#key-creation) | Direct mapping | No | Full | Yes |
| [HashiCorp Vault](../hashicorp/index.md#key-creation) | Direct mapping | Yes | Sign transaction only | Yes |
| [HD wallet](../hdwallets/index.md#key-creation) | Key-derivation | Yes | Full | No |
| [Kaleido keystore](../kaleido-keystore/index.md#key-creation) | Direct mapping | Yes | Full | No |
| [Remote module](../remotemodule/index.md#key-creation) | Either | Yes | Full | Yes (when implemented) |

### Keystore default attributes[​](./index.md#keystore-default-attributes "Direct link to Keystore default attributes")

When you create a keystore you can optionally provide default attributes for the keystore as a list of name and value pairs (of type `string`). When creating a key `attributes` can be used to include useful metadata about the key. Furthermore the inclusion of `attributes` can influence how a key is created in a keystore.

When creating a key in a keystore the keystore's default attributes are used in the following manner:

- when creating the key in the Kaleido platform UI the key's attributes will be pre-populated with the keystore default attributes. You can modify them before creating the key.
- when creating the key using the Kaleido platform key manager REST API, if you don't provide any `attibutes` then the key will be created with the keystore default attributes. If you are creating a key in a keystore that has default attributes specified, but you want the key to be created without any attributes, then set the `attributes` value to `{}` in the key create request payload.
