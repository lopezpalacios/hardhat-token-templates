---
title: "Field-level encryption architecture"
source: https://docs.kaleido.io/software/administration/security/encryption/field-level-architecture
scraped_at: 2026-07-24T12:51:52.276Z
---

# Field-level encryption architecture

The platform does not rely on database- or disk-level encryption alone. Each microservice that handles secrets encrypts the individual sensitive **fields** — OIDC client secrets, signing key material, and credentials for external services such as wallet providers, RPC endpoints, and IPFS servers — before they are written to PostgreSQL. This page describes how that works and why it allows keys to be rotated without downtime. See [Encryption](../../../configuration/encryption/index.md) for how to configure encryption on the platform Instance.

## Per-service `encrypted_secrets` table[​](./index.md#per-service-encrypted_secrets-table "Direct link to per-service-encrypted_secrets-table")

Every microservice that stores secrets keeps them in its own `encrypted_secrets` table, isolated to that service's database. Other resource tables in the service reference a row in this table rather than storing the secret value themselves.

Each row records both the ciphertext and the key it was encrypted under:

| Column | Purpose |
| --- | --- |
| `id` | Unique identifier for the secret row. |
| `owner_id` | The resource that owns the secret (client, certificate, and so on). |
| `secret_name` | Human-readable identifier for the secret, unique per owner. |
| `ciphertext` | The encrypted value. |
| `encryption_key_id` | Which encryption key configuration produced the ciphertext. |
| `encryption_key_version` | The version of the key material used. |
| `created` / `updated` | Timestamps. |

`owner_id` + `secret_name` is unique, and `encryption_key_id` and `encryption_key_version` are indexed. Recording the key and version against every item is what lets the platform decrypt each value with the correct key, and find exactly which rows need re-encrypting during a rotation.

## How a field is encrypted[​](./index.md#how-a-field-is-encrypted "Direct link to How a field is encrypted")

When a service stores a secret, it asks the configured **primary** key to encrypt the value:

- **Small values** are encrypted directly by the provider key (AWS KMS, Google Cloud KMS, Azure Key Vault, or the local AES-GCM key) and stored as the `ciphertext`.
- **Larger values** use envelope (two-part) encryption. The platform generates a random 256-bit data key, encrypts the value with AES-256-GCM using that data key, then encrypts the data key itself with the provider key. The stored value is `AES256GCM:<provider-encrypted-data-key>:<AES-encrypted-value>`.

Envelope encryption exists because provider keys — particularly asymmetric ones — limit how many bytes they will encrypt directly (for example, Azure Key Vault RSA-OAEP-256 caps at a few hundred bytes). The threshold at which the platform switches to envelope encryption is the `twoPartEncryptionTriggerSize`, which defaults per provider and can be tuned; see [Encryption configuration](../../../configuration/encryption/index.md). On decryption the platform reads the `AES256GCM:` prefix to know whether to unwrap a data key or decrypt the ciphertext directly.

## Why rotation is online[​](./index.md#why-rotation-is-online "Direct link to Why rotation is online")

Because every row carries its own `encryption_key_id` and `encryption_key_version`, the platform always knows which key decrypts a given value, and never has to assume a single global key. During a rotation the re-encryption job:

1. Decrypts each value with the key recorded on its row.
2. Re-encrypts it with the current primary key.
3. Updates the row's ciphertext, key id, and key version.

New writes always use the primary key, and reads work throughout because the recorded metadata still points each existing value at the key that can decrypt it. The job re-encrypts in the background until every row is on the primary key. This per-row metadata, combined with the per-service isolation above, is what makes key rotation a non-disruptive, resumable operation.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Rotate keys and tune envelope encryption in [Encryption configuration](../../../configuration/encryption/index.md).
- Review the [encryption overview](../overview/index.md) for supported providers and key types.
