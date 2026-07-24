---
title: "Azure Key Vault"
source: https://docs.kaleido.io/software/administration/security/encryption/azure-keyvault
scraped_at: 2026-07-24T12:51:51.731Z
---

# Azure Key Vault

Use an Azure Key Vault key to encrypt the platform's sensitive data at rest.

## Key requirements[​](./index.md#key-requirements "Direct link to Key requirements")

- A Key Vault key. An RSA 4096-bit key works with the default configuration; an RSA 2048-bit key requires `twoPartEncryptionTriggerSize: 190` (see [Encryption configuration](../../../configuration/encryption/index.md)).

See [Create a key vault](https://learn.microsoft.com/en-us/azure/key-vault/general/quick-create-portal).

## Access[​](./index.md#access "Direct link to Access")

The platform's workload identity needs the following Key Vault key permissions: `Get`, `WrapKey`, `UnwrapKey`, `Encrypt`, and `Decrypt`. Bind the identity through [workload identity](../../workload-identities/azure/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure encryption on the instance: [Encryption configuration](../../../configuration/encryption/index.md).
