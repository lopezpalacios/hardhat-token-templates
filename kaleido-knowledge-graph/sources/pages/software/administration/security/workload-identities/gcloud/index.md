---
title: "Google Cloud (Workload Identity)"
source: https://docs.kaleido.io/software/administration/security/workload-identities/gcloud
scraped_at: 2026-07-24T12:51:59.902Z
---

# Google Cloud (Workload Identity)

[GKE Workload Identity](https://cloud.google.com/kubernetes-engine/docs/how-to/workload-identity) lets a Kubernetes ServiceAccount impersonate a Google Cloud service account, through the cluster's OIDC issuer.

Annotate the ServiceAccount with the Google service account:

```
apiVersion: v1kind: ServiceAccountmetadata:  name: kaleidoplatform  namespace: default  annotations:    iam.gke.io/gcp-service-account: "<SERVICE_ACCOUNT_EMAIL>"
```

Bind the Kubernetes ServiceAccount to the Google service account by granting it the `roles/iam.workloadIdentityUser` role.

Grant the Google service account the permissions for the features you enable:

- **Encryption**: encrypt and decrypt on the Cloud KMS key. See [Google Cloud KMS](../../encryption/gcp-kms/index.md).
- **Object storage**: read and write on the bucket. See [GCP Cloud Storage](../../../infrastructure/storage/gcp-storage/index.md). When a service account key is not supplied, node pool scopes determine storage access.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Reference the ServiceAccount on the instance: [Encryption configuration](../../../configuration/encryption/index.md) and [Object storage configuration](../../../configuration/object-storage/index.md).
