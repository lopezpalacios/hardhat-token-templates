---
title: "Azure Blob Storage"
source: https://docs.kaleido.io/software/administration/infrastructure/storage/azure-blob
scraped_at: 2026-07-24T12:51:43.697Z
---

# Azure Blob Storage

Configure Azure Blob Storage for the Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- Azure Storage Account with container created
- Azure Workload Identity with `Storage Blob Data Contributor` role

See [Create a storage account](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-create) for Azure Blob setup.

---

## Instance configuration[​](./index.md#instance-configuration "Direct link to Instance configuration")

Enable Azure Blob Storage in the instance configuration. See [Object storage](../../../configuration/object-storage/index.md).

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Enable it in the [object storage configuration](../../../configuration/object-storage/index.md).
- Optionally configure [Azure Key Vault encryption](../../../security/encryption/azure-keyvault/index.md).
