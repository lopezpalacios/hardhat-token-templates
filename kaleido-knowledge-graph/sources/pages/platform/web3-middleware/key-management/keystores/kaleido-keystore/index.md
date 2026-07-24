---
title: "Kaleido keystore"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/kaleido-keystore
scraped_at: 2026-07-23T16:10:55.205Z
---

# Kaleido keystore

The Kaleido keystore is a direct-mapping keystore: each key in the keystore corresponds to exactly one piece of private key material, stored in the Kaleido platform's own encrypted storage. Unlike the [HD wallet](../hdwallets/index.md) keystore, there is no derivation scheme — every key has its own distinct material. Unlike cloud hardware security module (HSM) keystores, no external key management service is required.

The Kaleido keystore supports importing existing private key material, making it suitable for migrating keys from EVM-compatible clients and other external systems.

## Supported key specifications[​](./index.md#supported-key-specifications "Direct link to Supported key specifications")

| Key specification | Curve |
| --- | --- |
| `secp256k1` | SECG P-256K1 |
| `p-256` | NIST P-256 |
| `p-384` | NIST P-384 |
| `ed25519` | Ed25519 |

For more details on which public identifiers are supported for each key specification see [Naming of cryptogrpahic concepts](../../concepts/index.md).

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

When you create a key, the platform generates a new cryptographic keypair and stores the private material in its encrypted database. You must supply a `spec` to specify the curve. The `keyHandle` assigned to the resulting key is a randomly generated UUID.

Example create request:

```
POST /api/v2/keys
```

```
{  "name": "my-eth-key",  "keystoreName": "my-kaleido-keystore",  "spec": "secp256k1",  "publicIdentifierTypes": ["address_ethereum"]}
```

> Note: Key creation behaviour can be influenced by the existence of a [key constructor](../../keycreation/index.md#key-constructors) for this keystore type.

## Key import[​](./index.md#key-import "Direct link to Key import")

The Kaleido keystore supports importing existing private key material via the import endpoint:

```
POST /api/v2/keystores/{keystoreNameOrId}/keys/import
```

Key material is never transmitted in plaintext. Before calling the import endpoint you must first retrieve the keystore's encryption public key and use it to wrap the sensitive material as a JSON Web Encryption (JWE) token. The platform decrypts this token internally so that unprotected key bytes are never exposed outside your environment or the platform.

### Supported import formats[​](./index.md#supported-import-formats "Direct link to Supported import formats")

| Format value | Applicable specs | Description |
| --- | --- | --- |
| `pkcs8_der` | All | Binary PKCS#8 DER-encoded private key. Provide base64-encoded bytes in `wrappedKey`. |
| `pkcs8_pem` | All | Text PKCS#8 PEM-encoded private key. Provide the PEM string in `wrappedKey`. |
| `raw_hex` | `secp256k1` only | 0x-prefixed hex private scalar. Provide in `wrappedKey`. |
| `keystore_v3` | `secp256k1` only | Ethereum Keystore V3 JSON. Pass the keystore JSON unencrypted in `keystoreJSON` (it is already encrypted) and the decryption password JWE-wrapped in `encryptedPassword`. |

### Step 1 — Retrieve the keystore encryption key[​](./index.md#step-1--retrieve-the-keystore-encryption-key "Direct link to Step 1 — Retrieve the keystore encryption key")

Fetch the keystore's public encryption key as a JSON Web Key Set (JWKS). This key is unique to the keystore and is used to wrap your key material so that only the platform can decrypt it.

```
GET /api/v2/keystores/{keystoreNameOrId}/encryption/jwks
```

Example response:

```
{  "keys": [    {      "crv": "P-384",      "key_ops": ["encrypt", "wrapKey"],      "kid": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",      "kty": "EC",      "x": "<base64url-encoded P-384 x coordinate>",      "y": "<base64url-encoded P-384 y coordinate>"    }  ]}
```

### Step 2 — Wrap the key material as JWE[​](./index.md#step-2--wrap-the-key-material-as-jwe "Direct link to Step 2 — Wrap the key material as JWE")

Encrypt your key material (or, for `keystore_v3` format, the keystore password) using the public key from step 1. The required JWE parameters are:

| Parameter | Value |
| --- | --- |
| `alg` | `ECDH-ES+A256KW` |
| `enc` | `A256GCM` |
| `kid` | The `kid` from the JWKS response |

The following example uses the [jose](https://github.com/panva/jose) JavaScript library:

```
const jose = require('jose');async function wrapSecret(jwksJson, plaintext) {  const key = jwksJson.keys[0];  // Remove key_ops before import — ECDH-ES is not listed there  const { key_ops, use, ...keyWithoutOps } = key;  const publicKey = await jose.importJWK(keyWithoutOps, 'ECDH-ES');  return new jose.CompactEncrypt(new TextEncoder().encode(plaintext))    .setProtectedHeader({ alg: 'ECDH-ES+A256KW', enc: 'A256GCM', kid: key.kid })    .encrypt(publicKey);}
```

For `keystore_v3` format, call this function with the keystore's decryption password as the plaintext. For all other formats, call it with the raw key material (DER bytes, PEM text, or hex scalar as appropriate for the chosen format).

### Step 3 — Submit the import request[​](./index.md#step-3--submit-the-import-request "Direct link to Step 3 — Submit the import request")

#### Keystore V3 import[​](./index.md#keystore-v3-import "Direct link to Keystore V3 import")

Pass the Ethereum Keystore V3 JSON in `keystoreJSON` (unencrypted, as it is already encrypted by the V3 format) and the JWE-wrapped password in `encryptedPassword`:

```
POST /api/v2/keystores/{keystoreNameOrId}/keys/import
```

```
{  "name": "migrated-eth-key",  "spec": "secp256k1",  "format": "keystore_v3",  "keystoreJSON": "{\"version\":3,\"id\":\"<uuid>\",\"address\":\"<address>\",\"crypto\":{...}}",  "encryptedPassword": "<JWE compact serialization>",  "publicIdentifierTypes": ["address_ethereum"]}
```

#### Raw hex import[​](./index.md#raw-hex-import "Direct link to Raw hex import")

Wrap the private hex scalar as a JWE and pass it in `wrappedKey`:

```
POST /api/v2/keystores/{keystoreNameOrId}/keys/import
```

```
{  "name": "migrated-key",  "spec": "secp256k1",  "format": "raw_hex",  "wrappedKey": "<JWE compact serialization>",  "publicIdentifierTypes": ["address_ethereum"]}
```

### Import response[​](./index.md#import-response "Direct link to Import response")

A successful import returns the key record including its `keyHandle`:

```
{  "name": "migrated-eth-key",  "keystoreName": "my-kaleido-keystore",  "spec": "secp256k1",  "id": "k:<id>",  "keyHandle": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",  "index": 0,  "created": "2026-01-22T11:52:00.615258712Z",  "updated": "2026-01-22T11:52:00.615258712Z"}
```

For `secp256k1` keys the platform automatically generates an Ethereum address as a public identifier. You can retrieve it using:

```
GET /api/v2/public-identifiers?keyId={keyId}
```

```
{  "count": 1,  "total": 1,  "items": [    {      "id": "kpi:<id>",      "keyId": "k:<id>",      "type": "address_ethereum",      "value": "0x<ethereum-address>"    }  ]}
```
