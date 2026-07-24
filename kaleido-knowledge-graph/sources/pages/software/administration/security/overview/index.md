---
title: "Security"
source: https://docs.kaleido.io/software/administration/security/overview
scraped_at: 2026-07-24T12:51:56.752Z
---

# Security

Before installing the platform, provision the security and identity dependencies it integrates with. As with the infrastructure requirements, these are described here; the configuration that consumes them is applied when installing the platform.

## Areas[​](./index.md#areas "Direct link to Areas")

- **[Network security](../network-security/index.md)**: perimeter and in-cluster network controls.
- **[Encryption](../encryption/overview/index.md)**: the key management service used to encrypt sensitive data at rest.
- **[TLS certificates](../tls-certificates/overview/index.md)**: the Ingress server certificate and internal mTLS between services.
- **[OIDC identity provider](../oidc/overview/index.md)**: the identity provider that authenticates administrative users.
- **[Workload identities](../workload-identities/overview/index.md)**: how the platform authenticates to cloud services without static credentials.
- **[Image verification](../image-verification/index.md)**: auditing the mirrored images' Cosign signatures in bulk and enforcing them at admission.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Continue to [Installation](../../installation/overview/index.md).
