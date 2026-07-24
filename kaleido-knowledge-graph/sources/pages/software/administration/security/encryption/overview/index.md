---
title: "Encryption"
source: https://docs.kaleido.io/software/administration/security/encryption/overview
scraped_at: 2026-07-24T12:51:53.585Z
---

# Encryption

The platform encrypts sensitive data at rest before persisting it, including OIDC client credentials, signing key material, and credentials for external services such as wallet providers, RPC endpoints, and IPFS servers. Each microservice encrypts its own secrets into its PostgreSQL database.

Provide an encryption key from a supported provider. Local encryption is for development only; production deployments should use a cloud key management service.

## Supported providers and key types[​](./index.md#supported-providers-and-key-types "Direct link to Supported providers and key types")

| Provider | Key type | Notes |
| --- | --- | --- |
| AWS KMS | `SYMMETRIC_DEFAULT` (AES-256-GCM) | The only supported KMS key spec. A multi-region key is recommended for disaster recovery. |
| Azure Key Vault | RSA 4096, or RSA 2048 | RSA 2048 requires `twoPartEncryptionTriggerSize: 190`. |
| Google Cloud KMS | Symmetric encrypt/decrypt | The key resource name must omit the key version. |
| Local AES-GCM | 32-byte key in a Secret | Development only. |

Each provider's key and access requirements are covered in its guide:

- [AWS KMS](../aws-kms/index.md)
- [Azure Key Vault](../azure-keyvault/index.md)
- [Google Cloud KMS](../gcp-kms/index.md)

## Architecture[​](./index.md#architecture "Direct link to Architecture")

The platform encrypts individual sensitive fields before persisting them: each microservice stores secrets in its own `encrypted_secrets` table, encrypting new data with the **primary** key and recording the key and version used against every item. This per-service isolation and metadata tracking is what allows keys to be rotated without downtime. See [Field-level architecture](../field-level-architecture/index.md) for the detail.

## Key rotation[​](./index.md#key-rotation "Direct link to Key rotation")

New data is always encrypted with the **primary** key, and an automated job re-encrypts existing data when the key changes. Rotation works two ways:

- **Automatic rotation to the latest key version**: when the provider versions the key automatically (AWS KMS, Google Cloud KMS), the platform re-encrypts data to the latest version so all secrets use the most recent key material.
- **Rotation to a new key**: configuring a **secondary** key alongside the primary re-encrypts data from the secondary to the primary. Because the secondary can be any supported provider, the same mechanism migrates encryption from local to a cloud service, or between cloud providers.

Back up the database, and any local key material, before rotating. The fields, prerequisites, and rotation workflow are in [Encryption configuration](../../../configuration/encryption/index.md).

## Local encryption (development)[​](./index.md#local-encryption-development "Direct link to Local encryption (development)")

For development, provide a 32-byte AES-GCM key in a Secret:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-encryptionstringData:  # 32 bytes, or a 64-character hex string  fieldEncryptionKey: "<key>"
```

Note, this requires Kuberentes secrets encryption. This is generally not recommended for production in favor of a cloud key management service, but is useful for on-premise deployments.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure encryption on the instance: [Encryption configuration](../../../configuration/encryption/index.md).
