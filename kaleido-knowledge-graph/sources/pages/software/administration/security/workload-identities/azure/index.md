---
title: "Azure (Workload ID)"
source: https://docs.kaleido.io/software/administration/security/workload-identities/azure
scraped_at: 2026-07-24T12:51:58.965Z
---

# Azure (Workload ID)

[Microsoft Entra Workload ID](https://learn.microsoft.com/en-us/azure/aks/workload-identity-overview) lets Kubernetes ServiceAccounts authenticate to Azure as a user-assigned managed identity, through a federated credential that trusts the cluster's OIDC issuer.

Annotate the ServiceAccount with the identity:

```
apiVersion: v1kind: ServiceAccountmetadata:  name: kaleidoplatform  namespace: default  annotations:    azure.workload.identity/client-id: "<IDENTITY_CLIENT_ID>"    azure.workload.identity/tenant-id: "<IDENTITY_TENANT_ID>"
```

The platform pods must also carry the `azure.workload.identity/use: "true"` label, which is set on the instance (see [Encryption configuration](../../../configuration/encryption/index.md)).

Grant the identity the permissions for the features you enable:

- **Encryption**: Key Vault key permissions `Get`, `WrapKey`, `UnwrapKey`, `Encrypt`, and `Decrypt`. See [Azure Key Vault](../../encryption/azure-keyvault/index.md).
- **Object storage**: the `Storage Blob Data Contributor` role on the storage account. See [Azure Blob Storage](../../../infrastructure/storage/azure-blob/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Reference the ServiceAccount and pod label on the instance: [Encryption configuration](../../../configuration/encryption/index.md) and [Object storage configuration](../../../configuration/object-storage/index.md).
