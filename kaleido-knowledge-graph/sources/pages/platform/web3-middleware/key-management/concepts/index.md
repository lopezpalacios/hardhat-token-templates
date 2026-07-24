---
title: "Naming of cryptographic concepts"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/concepts
scraped_at: 2026-07-23T16:10:50.558Z
---

# Naming of cryptographic concepts

The naming of cryptographic concepts is essential for understanding how keys and their associated identifiers are managed within the Kaleido platform. This page explains the terminology and conventions used to describe keys, key specifications, public identifiers, and cryptographic signing parameters, providing clarity on how these elements interact in the context of secure key management and signing operations. Understanding these concepts will help you effectively configure, use, and integrate with the key manager service:

- [concepts in key management](./index.md#in-key-management)
- [concepts in signing operation](./index.md#in-signing-operations)

## In key management[​](./index.md#in-key-management "Direct link to In key management")

In blockchain technology, public identifiers are critical components for correctly identifying keys that manage digital assets, hold value, and facilitate secure transactions on networks. Keys in the Kaleido platform need to be identifiable by a public identifier when they are used for any Web3 activity, such as signing a transaction payload.

All public identifiers for a key are generated from a single piece of public key material that is associated with the private key material for the key using a hashing algorithm. Each piece of key material is generated according to a cryptographic algorithm and specific parameters, such as those outlined by the [National Instituture of Standards and Technology](https://www.nist.gov/) (NIST), to ensure the keys provide strong protection against current and foreseeable attacks.

The diagram below illustrates the important concepts for working with Kaleido managed keys: `Key spec` and `Public identifiers`.

[![Key public identifier creation](../../../../../assets/docs.kaleido.io/platform/assets/images/publicidentifiercreation-390db64e1dd704b428524cf8187e0cf6.png)](https://docs.kaleido.io/platform/assets/files/publicidentifiercreation-390db64e1dd704b428524cf8187e0cf6.png/)

### Key spec[​](./index.md#key-spec "Direct link to Key spec")

A **key specification (key spec)** is a comprehensive summary that defines the cryptographic algorithm and its parameters for a cryptographic key. It serves as a blueprint that determines how the key is generated and used within the cryptographic system.

A key spec encapsulates several critical components:

1. **Cryptographic algorithm**: The mathematical foundation used for key generation and operations (e.g. Elliptic Curves, Edwards Curves)
2. **Algorithm parameters**: Specific configuration values that define the algorithm's behavior (e.g. curve parameters, size)

#### Supported key specs in the Kaleido platform[​](./index.md#supported-key-specs-in-the-kaleido-platform "Direct link to Supported key specs in the Kaleido platform")

The following key spec types are supported in the platform:

| Name | API value | Details |
| --- | --- | --- |
| P-256 | `secp256r1` | P-256 curve by NIST, also known as secp256r1 by SECG. |
| P-384 | `secp384r1` | P-384 curve by NIST, also known as secp384r1 by SECG. |
| P-521 | `secp521r1` | P-521 curve by NIST, also known as secp521r1 by SECG. |
| Secp256k1 | `secp256k1` | secp256k1 curve by SECG, widely used in Bitcoin and other cryptocurrencies. |
| Ed25519 | `ed25519` | A twisted Edwards curve by IETF, Ed25519 is used for high-performance digital signatures. |

> **Important**: The availability of key specs is **subject to the keystore provider's choice**. Not all keystores support the same set of cryptographic algorithms and parameters.

This limitation exists because:

- **Hardware Security Modules (HSMs)** may only support specific, pre-approved algorithms for compliance reasons
- **Cloud KMS providers** implement different sets of algorithms based on their security policies and regional regulations
- **Compliance requirements** (FIPS 140-2, Common Criteria) may restrict which algorithms are available

### Public Identifier[​](./index.md#public-identifier "Direct link to Public Identifier")

A single public identifier has a **type** and **value** property. The value is the identity itself (for example, an `0x` hexadecimal string representing an Ethereum address), where that value has been generated based upon the specified type (e.g. `address_ethereum`).

#### Public identifier types[​](./index.md#public-identifier-types "Direct link to Public identifier types")

The key manager service supports a finite set of different public identifier types that can be created for a key. A key's underlying specification (known as a key spec) will determine the set of available public identifier types that can be created for that key.

A key spec is the cryptographic specification for a key. It determines properties such as algorithm and params that define how the key is generated. As such, not all public identifier types are applicable to all possible key specs in the platform.

Furthermore, the list of available key specs when creating a key in a keystore is determined by the type of the keystore. This is because the associated keystore provider may only be able to support the generation of keys with certain specifications.

#### Supported public identifier types in the Kaleido platform[​](./index.md#supported-public-identifier-types-in-the-kaleido-platform "Direct link to Supported public identifier types in the Kaleido platform")

The following public identifier types are supported in the platform:

| Name | API value | Details | Applicable key specs |
| --- | --- | --- | --- |
| Ethereum address | `address_ethereum` | This is the Ethereum address derived from the public key, all in lowercase to provide the minimal information needed to identify the public key. | **Secp256k1**, see [Ethereum Addresses](https://docs.ethers.io/v5/api/utils/address/) |
| **Example**: `0xa95e3a699002ce96b21415bf6bf86ef5ea4b88a8` |  |  |  |
| Ethereum address with checksum | `address_ethereum_checksum` | This is the Ethereum address derived from the public key, with checksum applied. The checksum is applied to the address to prevent errors in manual entry. | **Secp256k1**, see [Ethereum Addresses](https://docs.ethers.io/v5/api/utils/address/) |
| **Example**: `0xA95e3A699002cE96B21415Bf6bf86Ef5ea4B88a8` |  |  |  |
| Bitcoin legacy address (mainnet) | `address_bitcoin_legacy_mainnet` | This is the Bitcoin legacy address derived from the public key, using the mainnet parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `1GqqPgU1Coq4UNEX9mS36AZJFHNxE4Gg2Y` |  |  |  |
| Bitcoin legacy address (testnet) | `address_bitcoin_legacy_testnet` | This is the Bitcoin legacy address derived from the public key, using the testnet parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `mwMngjYz1qGKFUi8sLQQv5md7GyfCMjLYu` |  |  |  |
| Bitcoin segwit address (mainnet) | `address_bitcoin_segwit_mainnet` | This is the Bitcoin segwit address derived from the public key, using the mainnet parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `bc1q4hrr76el29jq8xpugfk5ged7q0cpncrp79d26l` |  |  |  |
| Bitcoin segwit address (testnet) | `address_bitcoin_segwit_testnet` | This is the Bitcoin segwit address derived from the public key, using the testnet parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `tb1q4hrr76el29jq8xpugfk5ged7q0cpncrp5rkepv` |  |  |  |
| Bitcoin legacy address (signet) | `address_bitcoin_legacy_signet` | This is the Bitcoin legacy address derived from the public key, using the default signet network parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `mqyieM2D9hTJSYFm3irJcaPqrgAbbBYnYT` |  |  |  |
| Bitcoin segwit address (signet) | `address_bitcoin_segwit_signet` | This is the Bitcoin native segwit (P2WPKH) address derived from the public key, using the default signet network parameters. | **Secp256k1**, see [Bitcoin](https://developer.bitcoin.org/glossary.html) |
| **Example**: `tb1qwtq3sgrg4y0lxkggm7628vuchv6rswdamyj7te` |  |  |  |
| Ripple classic address | `address_ripple_classic` | This is the Ripple classic address derived from the public key, using the base58-check encoding. | **Secp256k1**, see [XRP Ledger Addresses](https://xrpl.org/docs/references/protocol/data-types/basic-data-types#addresses) |
| **Example**: `rp8CXcum8SJtWzfK5KYY5uaZTb58pWE421G4HXQj` |  |  |  |
| Solana address | `address_solana` | This is the Solana address derived from the public key, using base58 encoding. | **Ed25519** |
| **Example**: `F2ABMPUzXUvthnDfVDwWco7TLGHzNBNYgZpBp6rEUJwv` |  |  |  |

#### Listing supported key specs and public identifiers using the API[​](./index.md#listing-supported-key-specs-and-public-identifiers-using-the-api "Direct link to Listing supported key specs and public identifiers using the API")

The key manager service provides an API route `/api/v2/keystore-types/{keystoreType}` to query the list of supported key specs and associated public identifier types for each keystore type.

For example, a `GET` request to `/api/v2/keystore-types/gcpKms` will return the supported key specs and public identifier types for a keystore of type `gcpKms` (Google Cloud Key Management):

```
{  "type": "gcpKms",  "supportedPublicIdentifierTypes": {    "ed25519": ["address_solana"],    "secp256k1": [      "address_ethereum",      "address_ethereum_checksum",      "address_bitcoin_legacy_mainnet",      "address_bitcoin_legacy_testnet",      "address_bitcoin_segwit_mainnet",      "address_bitcoin_segwit_testnet",      "address_ripple_classic"    ],    "secp256r1": []  }}
```

### Creating public identifiers[​](./index.md#creating-public-identifiers "Direct link to Creating public identifiers")

Public identifiers can be created in three distinct ways:

- as part of a discover request on the keystore
- as part of a key resolution (resolve) request for a single key
- or they can be created for a key that already exists in the platform.

#### Discovering keys in a keystore[​](./index.md#discovering-keys-in-a-keystore "Direct link to Discovering keys in a keystore")

A public identifier can be created for any new keys that get created as a result of sending a discover request to a keystore. For more information on how keystores are able to discover keys and create public identifiers for them, see [Keystore discovery](../keystores/overview/index.md#keystore-discovery).

#### Resolved keys[​](./index.md#resolved-keys "Direct link to Resolved keys")

The key manager service provides a resolve API route `/api/v2/resolve` that supports the ability to resolve to an existing key in the platform, or request that a new key be created if it doesn't yet exist. As part of that resolve request, it is possible to also specify the resolution of public identifiers for that key so that they are created when they don't exist.

To create a public identifier as part of a key resolve request, the identity for the key to resolve (either the `keyURI` or `id` of the key) needs to be provided, along with the `autoPublicIdentifierCreation` flag set to `true`, and the public identifier types that should be created. The following **POST** request will:

- resolve to a key with the given `kld:///keystore/test/key/folder1/key1` keyURI
- with a key spec of `secp256k1`
- create the key should it not yet exist (as `autoKeyCreation` is set to `true`)
- resolve the public identifiers of type `address_ethereum` and `address_ethereum_checksum`
- and create them should they not yet exist (as `autoPublicIdentifierCreation` is set to `true`)

```
{  "identifier": {    "uri": "kld:///keystore/test/key/folder1/key1"  },  "spec": "secp256k1",  "autoKeyCreation": true,  "publicIdentifierTypesToResolve": [    "address_ethereum",    "address_ethereum_checksum"  ],  "autoPublicIdentifierCreation": true}
```

#### Existing keys[​](./index.md#existing-keys "Direct link to Existing keys")

To create a new public identifier for a key that already exists, the ID for the key needs to be provided along with the public identifier type that should be created. Any public identifier creation request will target the respective service for that key manager using the `/api/v2/public-identifiers` route. The following **POST** request will create a public identifier of type `address_ethereum` for the key with the given `keyID`:

```
{  "keyID": "<key_id>",  "type": "address_ethereum"}
```

### Retrieving key public identifier information[​](./index.md#retrieving-key-public-identifier-information "Direct link to Retrieving key public identifier information")

The key manager service provides a convenience function to return all known public key information about a key. When using the key manager v2 API, you can use the `fetchDetail=true` query parameter for a GET request on the `/key` or `/keys` routes to return:

- `publicKey` - the key's DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI)
- `publicIdentifiers` - a list of public identifiers associated with the key

## In signing operations[​](./index.md#in-signing-operations "Direct link to In signing operations")

The diagram below shows the parameters that can be used to configure signing requests using keys managed by the Kaleido platform:

[![signing](../../../../../assets/docs.kaleido.io/platform/assets/images/payloadsigning-486593fa49ddfa676c830d464e26f25e.png)](https://docs.kaleido.io/platform/assets/files/payloadsigning-486593fa49ddfa676c830d464e26f25e.png/)

### Encoding[​](./index.md#encoding "Direct link to Encoding")

The **encoding** parameter specifies how the payload data is formatted as a string, independent of cryptographic operations. This is purely a data representation choice and does not affect the cryptographic signing process.

### Format[​](./index.md#format "Direct link to Format")

The **format** parameter describes the nature of the payload content.

### Algorithm[​](./index.md#algorithm "Direct link to Algorithm")

The **algorithm** parameter specifies the cryptographic signing algorithm to use. The available algorithms depend on the key's cryptographic specification and the keystore provider's capabilities.

The following table shows which signing algorithms and formats are supported for each key specification:

| Key spec | Supported algorithms | Supported input formats | Supported output formats |
| --- | --- | --- | --- |
| `secp256k1` | `ecdsa_256` | `digest` | `rs` `rsv` `der` |
| `secp256r1` | `ecdsa_256` | `digest` | `rs` `der` |
| `secp384r1` | `ecdsa_384` | `digest` | `rs` `der` |
| `secp521r1` | `ecdsa_512` | `digest` | `rs` `der` |
| `ed25519` | `eddsa_ed25519` | `message` | `der` |

**JSON Payload Reference**: For detailed information about the JSON request and response formats for resolve and sign operations, including all supported algorithms, formats, and encoding schemes, see the [JSON Payload Reference](../json-payload-reference/index.md).
