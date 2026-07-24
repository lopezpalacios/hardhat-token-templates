---
title: "Workload identities"
source: https://docs.kaleido.io/software/administration/security/workload-identities/overview
scraped_at: 2026-07-24T12:52:00.497Z
---

# Workload identities

The Kaleido platform prefers to authenticates to cloud services, such as key management and object storage, using workload identity rather than static credentials.

The Kubernetes cluster issues each platform pod a short-lived OAuth 2.0 / OIDC JSON Web Token (JWT) for its Kubernetes ServiceAccount, and the cloud provider, configured to trust the cluster's OIDC issuer and JWKS endpoint, exchanges that token for cloud credentials. No long-lived secret is stored in the cluster.

Each cloud provider implements this pattern differently:

- **AWS** — IAM Roles for Service Accounts (IRSA). See [AWS](../aws/index.md).
- **Azure** — Microsoft Entra Workload ID. See [Azure](../azure/index.md).
- **Google Cloud** — GKE Workload Identity. See [Google Cloud](../gcloud/index.md).

The platform's pods run under the ServiceAccount named in `spec.serviceAccount.name`; you grant that identity the permissions the enabled features require.

## Permissions the identity needs[​](./index.md#permissions-the-identity-needs "Direct link to Permissions the identity needs")

Grant the workload identity only the permissions for the features you enable:

- **Encryption**: encrypt and decrypt on the KMS or Key Vault key. See [Encryption](../../encryption/overview/index.md).
- **Object storage**: read and write on the bucket or container. See [Storage](../../../infrastructure/storage/overview/index.md).
- **Managed signing** (AWS): permission to assume the signing roles used by the key manager.

## Static credentials[​](./index.md#static-credentials "Direct link to Static credentials")

If workload identity is not available in your environment, the platform can use static credentials supplied through a Secret instead. See the per-feature configuration in [Encryption configuration](../../../configuration/encryption/index.md) and [Object storage configuration](../../../configuration/object-storage/index.md).

## Platform applications[​](./index.md#platform-applications "Direct link to Platform applications")

The same OAuth 2.0 and JWT/JWKS pattern secures access to the platform's own API: external workloads and infrastructure-as-code automation authenticate as platform **applications**, presenting a JWT the platform verifies against a configured issuer and JWKS endpoint. See [Platform applications](../kaleido-platform/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure the workload identity for your provider: [AWS](../aws/index.md), [Azure](../azure/index.md), or [Google Cloud](../gcloud/index.md).
