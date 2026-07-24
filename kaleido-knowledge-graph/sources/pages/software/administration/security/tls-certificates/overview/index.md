---
title: "TLS certificates"
source: https://docs.kaleido.io/software/administration/security/tls-certificates/overview
scraped_at: 2026-07-24T12:51:58.279Z
---

# TLS certificates

The platform uses TLS in two places: a server certificate for the Ingress that terminates external HTTPS, and mutual TLS (mTLS) between platform services for zero-trust authentication, which complements [network security](../../network-security/index.md).

## What the platform needs[​](./index.md#what-the-platform-needs "Direct link to What the platform needs")

- **External Ingress certificate**: a single server TLS certificate for the platform's domain. A wildcard certificate is preferred, matching the wildcard ingress host.
- **Internal mTLS**: client and server certificates for service-to-service traffic. The platform provisions these per runtime from a private certificate authority you provide.

## Options[​](./index.md#options "Direct link to Options")

- **[cert-manager](../cert-manager/index.md)** (recommended): a private self-signed issuer for internal mTLS, and an ACME issuer such as Let's Encrypt or DigiCert for the external Ingress certificate.
- **[Self-managed](../self-managed/index.md)**: provide the Ingress and mTLS certificates yourself, for environments without cert-manager or with an external PKI.
- **[Istio service mesh](../istio-service-mesh/index.md)**: delegate internal mTLS to an Istio mesh instead of platform-managed certificates.

> The platform builds internal service names from the cluster domain (`<service>.<namespace>.svc.<cluster-domain>`). If your cluster does not use `cluster.local`, set the cluster domain on the instance so mTLS certificate names match.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Provision certificates with [cert-manager](../cert-manager/index.md), or bring your own with [self-managed certificates](../self-managed/index.md).
