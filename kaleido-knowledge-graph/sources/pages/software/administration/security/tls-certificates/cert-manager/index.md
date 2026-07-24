---
title: "cert-manager"
source: https://docs.kaleido.io/software/administration/security/tls-certificates/cert-manager
scraped_at: 2026-07-24T12:51:57.258Z
---

# cert-manager

[cert-manager](https://cert-manager.io/) is the recommended way to provision the platform's certificates. It is not required, but it automates both internal mTLS and the external Ingress certificate.

**Minimum version**: v1.18

## Internal mTLS[​](./index.md#internal-mtls "Direct link to Internal mTLS")

Provide a private issuer, such as a self-signed CA, as a `ClusterIssuer` (or a namespaced `Issuer` if you cannot create cluster-scoped resources). The platform uses it to provision and rotate per-runtime client and server certificates for mTLS. The instance references this issuer when [installed](../../../installation/overview/index.md).

### Certificate authority duration[​](./index.md#certificate-authority-duration "Direct link to Certificate authority duration")

cert-manager does not reissue leaf certificates when a managing CA or intermediate expires. To avoid downtime, give CA certificates a longer duration than the 90-day leaf certificates the platform issues, for example a one-year root, a 180-day intermediate, and 90-day leaves.

## External Ingress certificate[​](./index.md#external-ingress-certificate "Direct link to External Ingress certificate")

For the Ingress certificate, use an ACME issuer such as Let's Encrypt or DigiCert to obtain a verified certificate for the platform domain, or any issuer you prefer. The certificate is requested for the wildcard ingress host and referenced from the ingress; see [Ingress management](../../../configuration/ingress-management/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure the instance issuer and ingress certificate: [Installation](../../../installation/overview/index.md) and [Ingress management](../../../configuration/ingress-management/index.md).
