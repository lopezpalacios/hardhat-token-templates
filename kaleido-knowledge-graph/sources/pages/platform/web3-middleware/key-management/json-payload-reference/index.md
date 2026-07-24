---
title: "Keystore integration JSON payload formats"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/json-payload-reference
scraped_at: 2026-07-23T15:55:48.244Z
---

# Keystore integration JSON payload formats

This document describes standard formats that allow integration of any key management system (KMS) with the Kaleido platform.

The formats of the following operations are defined in this document:

- Resolving key lookup strings into key identifiers with optional creation of new key mappings or key materials
- Signing payloads using resolved key identifiers to generate digital signatures

Kaleido users will see these formats across the Kaleido platform wherever key resolution and signing operations are required:

1. Building connector workflow using handler actions provided by the Kaleido key manager service
2. Integrating a new key management system via the Kaleido remote signing module
3. Handling tamperproof payloads for offline key resolution and signing (cold wallet scenarios)

The interface supports multiple key specifications (secp256k1, P-256, P-384, P-521, Ed25519), a defined list of public identifier types and various signing algorithms and formats to accommodate diverse cryptographic requirements and protocols.

> Note: For understanding the underlying cryptographic concepts (key specification, public identifiers, signing algorithm and formats), see [Naming of cryptographic concepts](../concepts/index.md).

## Resolve[​](./index.md#resolve "Direct link to Resolve")

The resolve operation allows users to locate keys using lookup strings and metadata. Optionally, it creates new keys or key mappings in the backing keystores, and generates missing public identifiers. This operation locates and prepares a key for signing.

The result of this operation does not expose the private key materials in any way. It must only return identifiers presenting logical mappings to the key material and its public metadata, such as a UUID or logical identifier for a mapping to the key, the specification of the key, and any requested public key identifiers.

## Resolve request payload[​](./index.md#resolve-request-payload "Direct link to Resolve request payload")

```
{  /* A lookup string that identifies the key to find or create. */  "lookup": "string",  /* Public identifiers to resolve or generate for the public key. Optional */  "requiredPublicIdentifiers": [    "string1",    "string2"    // ... etc.  ],  /* If true, the system will attempt to generate any requiredPublicIdentifiers that are missing. Else it will fail if any requested requiredPublicIdentifiers do not exist. Optional, defaults to false */  "generatePublicIdentifiers": true,  /* The expected key specification of the resolved key. The request will fail if a key of the wrong spec exists. Optional */  "keySpec": "string",  /* If true, a new key-mapping will be created if one does not already exist, which might result in a new key being created in the backing key storage. Optional, defaults to false */  "autoKeyCreation": true,  /* Additional structured information for key creation. Optional */  "path": [    {      "name": "string",      "index": 1    }  ],  /* If true, and a key is resolved or created, the API response will include a DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). Optional, defaults to false. */  "returnPublicKey": false,  /* The attributes of the key for key creation. Optional */  "attributes": {    "string": "string"  }}
```

### lookup[​](./index.md#lookup "Direct link to lookup")

Type: String Required: Yes

The lookup string is used to locate the key material for signing operations. See [Lookup String Processing](./index.md#lookup-string-processing) for processing of this field. The KMS system might have to delegate the resolve call to a further downstream KMS system, or it might directly know the mapping to the secure storage of the key.

All private keys mapped by the KMS must have a unique `keyIdentifier`. The same `keyIdentifier` uniquely identifies the same piece of key material without any additional information.

In comparison, a single piece of key material can have multiple different `lookup` string values that may be specified by users. They can be one of:

- Lookup string
- Key identifier
- Public identifiers

Public identifiers are unique string identifiers generated from the key material. The generation algorithms are defined by Web 3 ecosystems, such as Ethereum, Bitcoin, Ripple, and Stellar addresses. They guarantee the universal uniqueness of the generated public identifiers.

Multiple `lookup` strings might resolve to the same `keyIdentifier`. The mapping between a `lookup` string and a `keyIdentifier` may change over time.

#### Lookup String Processing[​](./index.md#lookup-string-processing "Direct link to Lookup String Processing")

The KMS processes lookup strings in the following strict order of priority to determine the identifier type and resolve the key:

1. **Direct `keyIdentifier` match**

- Checks if the string directly matches an existing keyIdentifier
- Examples: UUID, HSM slot ID, or cryptographic reference
- Kaleido's key manager service uses [UUIDs](../keycreation/index.md#key-ids) as key identifiers, with each key mapping storing a `keyHandle` field pointing to the key materials in the downstream keystore.
2. **Logical identifier parsing**

- Attempts to parse the string as a logical identifier (URI, name, or path-based structure)
- Must resolve to exactly one key mapping
- The KMS should use constrained syntax such as a URI to prevent conflicts with values of other key identifier and public identifier formats
- Example: Kaleido [Key URIs](../keycreation/index.md#key-uris) with `kld://` prefix allows path-based naming and additional context
3. **Public identifier match**

- Matches against a known [Public Identifier](../concepts/index.md#public-identifier) in the KMS system
- `requiredPublicIdentifiers` must be specified, and include the type of the public identifier provided in the `lookup`
- **Important**: Lookup fails if the public identifier has not yet been generated in the KMS system or is not inside the `requiredPublicIdentifiers` array. Resolving a key using a public identifier cannot generate new public identifiers, it can only return existing ones.
4. **Auto-creation (optional)**

- Creates a new key mapping when `autoKeyCreation: true` and sufficient information is provided
- Required information for auto-creation is implementation-specific
- Whether auto-creation results in new key mapping or key material creation in the KMS is implementation-specific
- **Note**: The generated key mapping must have a unique public key so that unique public identifiers can be generated from it

### requiredPublicIdentifiers[​](./index.md#requiredpublicidentifiers "Direct link to requiredPublicIdentifiers")

Type: Array of strings Required: No

The public identifier types to resolve or generate for the key. When a public identifier is used as the `lookup` value, that public identifier must already exist and cannot be generated as part of the same resolve request.

Supported values:

- `address_ethereum` - Ethereum address (lowercase)
- `address_ethereum_checksum` - Ethereum address with checksum
- `address_bitcoin_legacy_mainnet` - Bitcoin legacy address (mainnet)
- `address_bitcoin_legacy_testnet` - Bitcoin legacy address (testnet)
- `address_bitcoin_segwit_mainnet` - Bitcoin SegWit address (mainnet)
- `address_bitcoin_segwit_testnet` - Bitcoin SegWit address (testnet)
- `address_bitcoin_legacy_signet` - Bitcoin legacy address (signet)
- `address_bitcoin_segwit_signet` - Bitcoin SegWit address (signet)
- `address_ripple_classic` - XRP classic address
- `address_solana` - Solana address

> **Note**: A Kaleido remote signing module does not need to implement public identifier support, because public identifiers are handled by the Kaleido key manager service.

### generatePublicIdentifiers[​](./index.md#generatepublicidentifiers "Direct link to generatePublicIdentifiers")

Type: Boolean Required: No Default: false

When set to `true`, any missing public identifiers specified in `requiredPublicIdentifiers` will be created automatically for the key.

> **Note**: A Kaleido remote signing module does not need to implement public identifier support, because public identifiers are handled by the Kaleido key manager service.

### keySpec[​](./index.md#keyspec "Direct link to keySpec")

Type: String Required: No (Yes when `autoKeyCreation` is set to true).

The expected key specification of the resolved key, expressed as a combination of the type of cryptography and the curve. The request will fail if a key with the wrong specification exists.

Supported values:

- `secp256k1` - Secp256k1 curve (used in Bitcoin and Ethereum) - Elliptic Curve (Weierstrass/Koblitz)
- `secp256r1` - P-256 curve by NIST - Elliptic Curve (Weierstrass/NIST)
- `secp384r1` - P-384 curve by NIST - Elliptic Curve (Weierstrass/NIST)
- `secp521r1` - P-521 curve by NIST - Elliptic Curve (Weierstrass/NIST)
- `ed25519` - Ed25519 curve - EdDSA

### returnPublicKey[​](./index.md#returnpublickey "Direct link to returnPublicKey")

Type: Boolean Required: No Default: false

When set to `true`, and a key is resolved or created, the API response will include a DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). Optional, defaults to false.

### autoKeyCreation[​](./index.md#autokeycreation "Direct link to autoKeyCreation")

Type: Boolean Required: No Default: false

When set to `true`, a new key mapping or key material will be created if one does not already exist for the provided `lookup` in the backing keystore.

> **Note**: The Kaleido key manager service requires a [key URI](../keycreation/index.md#key-uris) to be provided as the value of the `lookup` field for auto key creation.

### path[​](./index.md#path "Direct link to path")

Type: Array of `KeyPathPart` objects Required: No

The folder path of the key, if applicable. Only used as information for key creation.

> **Note**: The Kaleido key manager service does not support `path`, use [Key URIs](../keycreation/index.md#key-uris) as `lookup` string to specify structure information instead. However, it does generate and propagate the path information in `resolve` payloads to configured downstream remote signing modules.

**KeyPathPart** Type: Object

- **name** Type: String The name of the path segment.
- **index** Type: Number The index of the path segment.

### attributes[​](./index.md#attributes "Direct link to attributes")

Type: Map of strings Required: No

The attributes of the key, if applicable. Only used as information for key creation.

## Resolve response payload[​](./index.md#resolve-response-payload "Direct link to Resolve response payload")

```
{  /* The unique identifier of the resolved key */  "keyIdentifier": "string",  /* The key specification of the resolved key */  "keySpec": "string",  /* The resolved public identifier information for the key */  "publicIdentifiers": [    {      "type": "string",      "value": "string"    }  ],  /* A DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). The value is base64 encoded */  "publicKey": "string"}
```

### keyIdentifier[​](./index.md#keyidentifier "Direct link to keyIdentifier")

Type: String

The unique identifier of the resolved key. This is typically a [Key ID](../keycreation/index.md#key-ids) that can be used for subsequent operations like signing.

### keySpec[​](./index.md#keyspec-1 "Direct link to keySpec")

Type: String

The key specification of the resolved key. For details about supported key specifications, see [Supported key specs](../concepts/index.md#supported-key-specs-in-the-kaleido-platform).

### publicIdentifiers[​](./index.md#publicidentifiers "Direct link to publicIdentifiers")

Type: Array of `PublicIdentifier` objects

The resolved public identifier information for the key. For information about public identifier types and their creation, see [Public Identifier](../concepts/index.md#public-identifier).

**PublicIdentifier** Type: Object

- **type** Type: String The type of the public identifier.
- **value** Type: String The value of the public identifier.

### publicKey[​](./index.md#publickey "Direct link to publicKey")

Type: String

A DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). The value is base64 encoded.

## Resolve examples[​](./index.md#resolve-examples "Direct link to Resolve examples")

**Example 1: Resolve key by key ID**

Kaleido key manager service:

- Request:

```
{  "lookup": "k:x8i3k56o89p",  "keySpec": "secp256k1",  "requiredPublicIdentifiers": ["address_ethereum_checksum"],  "generatePublicIdentifiers": true}
```
- Response:

```
{  "keyIdentifier": "k:x8i3k56o89p",  "keySpec": "secp256k1",  "publicIdentifiers": [    {      "type": "address_ethereum_checksum",      "value": "0x8e12aD3bC4567890eF1234567890aBcDeF123456"    }  ]}
```

**Example 2: Resolve key by URI with auto-creation**

Kaleido key manager service:

- Request:

```
{  "lookup": "kld:///keystore/my-keystore/key/my-key",  "keySpec": "secp256k1",  "autoKeyCreation": true,  "requiredPublicIdentifiers": ["address_ethereum_checksum"],  "generatePublicIdentifiers": true,  "attributes": {    "key_labels": ["Signing Key Group A"]  }}
```
- Response:

```
{  "keyIdentifier": "k:x8i3k56o89p",  "keySpec": "secp256k1",  "publicIdentifiers": [    {      "type": "address_ethereum_checksum",      "value": "0x8e12aD3bC4567890eF1234567890aBcDeF123456"    }  ]}
```

Kaleido remote signing module:

- Request:

```
{  "keySpec": "secp256k1",  "autoKeyCreation": true,  "returnPublicKey": true,  "path": [    {      "name": "my-key",      "index": 832    }  ],  "attributes": {    "key_labels": ["Signing Key Group A"]  }}
```
- Response:

```
{  "keyIdentifier": "01997374-8ea6-793d-95de-bcac00601a5a",  "keySpec": "secp256k1",  "publicKey": "MFYwEAYHKoZIzj0CAQYFK4EEAAoDQgAEeb5mfvncu6xVoGKVzo..."}
```

**Example 3: Resolve key by Ethereum address**

Kaleido key manager service:

- Request:

```
{  "lookup": "0x8e12aD3bC4567890eF1234567890aBcDeF123456",  "keySpec": "secp256k1",  "autoKeyCreation": true,  "requiredPublicIdentifiers": ["address_ethereum_checksum"],  "generatePublicIdentifiers": true}
```
- Response:

```
{  "keyIdentifier": "k:x8i3k56o89p",  "keySpec": "secp256k1",  "publicIdentifiers": [    {      "type": "address_ethereum_checksum",      "value": "0x8e12aD3bC4567890eF1234567890aBcDeF123456"    }  ]}
```

## Sign[​](./index.md#sign "Direct link to Sign")

Creates a digital signature using a resolved key by providing the key identifier. This operation performs cryptographic signing on the provided payload using the specified signing algorithm and format.

The signing operation supports multiple key specifications, signing algorithms, and output formats to accommodate diverse cryptographic requirements and protocols.

## Sign request payload[​](./index.md#sign-request-payload "Direct link to Sign request payload")

```
{  /* The unique identifier of the key to use for signing. Returned by the Resolve operation. Required */  "keyIdentifier": "string",  /* Describes the input and output payload combination for the signer. Required */  "format": "string",  /* The encoding scheme for the request and response payloads. Optional, defaults to base64 */  "encoding": "string",  /* The signing algorithm to use. Must be compatible with the key specification of the key. Required */  "algorithm": "string",  /* The payload to sign, encoded according to the specified encoding parameter. Required */  "payload": "string"}
```

### keyIdentifier[​](./index.md#keyidentifier-1 "Direct link to keyIdentifier")

Type: String Required: Yes

The unique identifier of the key to use for signing. Returned by the `Resolve` operation.

### format[​](./index.md#format "Direct link to format")

Type: String Required: Yes

Describes the input and output payload requirements to the signer. The format `<input_format>:<output_format>` specifies what the format of the input payload is in the request, and how the returned output signature should be formatted. It is used as instructions to the signer on how the process the input and output payloads.

Supported values:

- `digest:rs` - Digest input with rs signature output for ECDSA
- `digest:rsv` - Digest input with 65 byte rsv signature output, including a `v` parity bit (secp256k1)
- Kaleido KMS only supports 0 or 1 for `v` and strictly enforces canonical 'low-s' values for `s`.
- `message:rs` - Message input with RS signature output (for Ed25519)

> **Note**: A Kaleido remote signing module only needs to implement the following formats, Kaleido key manager service will handle the transformation to other formats:
>
> - `digest:rs` - For ECDSA, Digest input with rs signature output
> - `message:rs` - For Ed25519, Message input with RS signature output

### encoding[​](./index.md#encoding "Direct link to encoding")

Type: String Required: No Default: base64

The encoding scheme for the request and response payloads.

Supported values:

- `base64` - Base64 encoding
- `hex_0x` - Hexadecimal encoding with 0x prefix

> **Note**: A Kaleido remote signing module must accept a `base64` encoded payload, Kaleido key manager service will handle the transformation to other encoding types.

### algorithm[​](./index.md#algorithm "Direct link to algorithm")

Type: String Required: Yes

The signing algorithm to use. Must be compatible with the key specification of the key.

Supported values:

- `ecdsa_256` - ECDSA signing expecting a 256-bit hash digest as input
- `ecdsa_384` - ECDSA signing expecting a 384-bit hash digest as input
- `ecdsa_512` - ECDSA signing expecting a 512-bit hash digest as input
- `eddsa_ed25519` - EdDSA signing expecting a raw message as input

### payload[​](./index.md#payload "Direct link to payload")

Type: String Required: Yes

The payload to sign, encoded according to the specified `encoding` parameter. The payload format depends on the `format` parameter:

- For `digest:*` formats: The payload should be a hash digest of the original message
- For `message:*` formats: The payload should be the original message

## Sign response Payload[​](./index.md#sign-response-payload "Direct link to Sign response Payload")

```
{  /* The digital signature of the provided payload, encoded according to the specified encoding parameter */  "signature": "string"}
```

### signature[​](./index.md#signature "Direct link to signature")

Type: String

The digital signature of the provided payload, encoded according to the specified `encoding` parameter. The signature format depends on the `format` parameter.

> **Note**: A Kaleido remote signing module must return a `base64` encoded signature, Kaleido key manager service will handle the transformation to other encoding types.

## Sign examples[​](./index.md#sign-examples "Direct link to Sign examples")

**Example 1: Sign a message digest with ECDSA**

Kaleido key manager service:

- Request:

```
{  "keyIdentifier": "k:x8i3k56o89p",  "format": "digest:rs",  "encoding": "hex_0x",  "algorithm": "ecdsa_256",  "payload": "0xff80f73aa3f32acb2f002eeb2fc0f6500736b6f6d28dcee16348a0d1e2e8f251"}
```
- Response:

```
{  "signature": "0x54e289a4374de21b26871b842bd77715733a7f3ad87f9e56a86d9112a15f9a163f3a69c85f0fc7c4b32732e10d715d4a8d22a3f55f98fce85b2d9f6fc8f6ecf4"}
```

Kaleido remote signing module:

- Request:

```
{  "keyIdentifier": "01997374-8ea6-793d-95de-bcac00601a5a",  "algorithm": "ecdsa_256",  "format": "digest:rs",  "payload": "p//G+L8e12ZRwUdWoGHWYvWA/03kO0n6gtgKS4D4Q0o="}
```
- Response:

```
{  "signature": "z6TAvA5rSxKqJm7pU7wqZmAqjgm1A9S1Zcsk9y8yzQg7gWqgUXgrQiwMghnsxg9cVQn29kgBzAEdYeF47DjV2A=="}
```

**Example 2: Sign with secp256k1 RSV format**

Kaleido key manager service:

- Request:

```
{  "keyIdentifier": "k:x8i3k56o89p",  "format": "digest:rsv",  "algorithm": "ecdsa_256",  "payload": "p//G+L8e12ZRwUdWoGHWYvWA/03kO0n6gtgKS4D4Q0o="}
```
- Response:

```
{  "signature": "VOJpDdN4hsmhxuEK9d3FXM6fzrYf55WqG2REqFfmhY/OmnIXw/HxLMnMuENcV1KjSKj9V+Y/OhbLZ9vyPbs9QE="}
```

Kaleido remote signing module:

- Request:

```
{  "keyIdentifier": "01997374-8ea6-793d-95de-bcac00601a5a",  "format": "digest:rs",  "algorithm": "ecdsa_256",  "payload": "p//G+L8e12ZRwUdWoGHWYvWA/03kO0n6gtgKS4D4Q0o="}
```
- Response:

```
{  "signature": "VOKJpDdN4hsmhxuEK9d3FXM6fzrYf55WqG2REqFfmhY/OmnIXw/HxLMnMuENcV1KjSKj9V+Y/OhbLZ9vyPbs9A=="}
```
