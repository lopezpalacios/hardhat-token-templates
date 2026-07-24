---
title: "Self-managed certificates"
source: https://docs.kaleido.io/software/administration/security/tls-certificates/self-managed
scraped_at: 2026-07-24T12:51:58.390Z
---

# Self-managed certificates

If you do not use cert-manager, provide the platform's certificates yourself. This still encrypts all traffic, but with a shared certificate rather than the per-runtime, point-to-point trust cert-manager provides.

Disable the platform's cert-manager integration with the `disable-cert-manager` operator option.

## Ingress certificate[​](./index.md#ingress-certificate "Direct link to Ingress certificate")

Provide the external Ingress certificate as a TLS Secret and reference it from the ingress; see [Ingress management](../../../configuration/ingress-management/index.md).

## Internal mTLS certificate[​](./index.md#internal-mtls-certificate "Direct link to Internal mTLS certificate")

Provide a single certificate shared by all platform services. It must:

- be valid for both client and server authentication
- have the common name `kaleidoplatform`, matching the instance name
- include a SAN for `*.<NAMESPACE>.svc.<CLUSTER_DOMAIN>` so every service FQDN is trusted

Generate a self-signed example and store it in a Secret (replace the namespace and cluster domain):

```
openssl req -x509 -newkey rsa:4096 -keyout tls.key -out tls.crt -sha256 -days 3650 -nodes \  -subj "/CN=kaleidoplatform" \  -addext "subjectAltName = DNS:*.default.svc.cluster.local" \  -addext "extendedKeyUsage = clientAuth,serverAuth"cp tls.crt ca.crtkubectl create secret generic kaleidoplatform-mtls \  --from-file=tls.crt --from-file=ca.crt --from-file=tls.key
```

The instance references this Secret for mTLS when [installed](../../../installation/overview/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Wire the certificates into the instance: [Installation](../../../installation/overview/index.md) and [Ingress management](../../../configuration/ingress-management/index.md).
