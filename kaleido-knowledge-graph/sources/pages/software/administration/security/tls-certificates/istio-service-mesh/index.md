---
title: "Istio service mesh"
source: https://docs.kaleido.io/software/administration/security/tls-certificates/istio-service-mesh
scraped_at: 2026-07-24T12:51:57.396Z
---

# Istio service mesh

As an alternative to platform-managed mTLS, an [Istio](https://istio.io/) service mesh can secure service-to-service traffic with automatic mTLS through sidecar injection.

To delegate internal mTLS to Istio:

- Enable the `istio` operator option.
- Disable platform mTLS (`mtls.enabled: false`) and the cert-manager integration (the `disable-cert-manager` operator option), so the platform does not provision its own certificates.

The mesh then issues and rotates the workload certificates.

> You may instead prefer to treat the platform namespace as its own island of trust: keep platform-managed mTLS from cert-manager and leave the platform out of the mesh. Both approaches are supported; choose based on your security posture.

Network policies are still recommended alongside Istio for network-layer defense in depth; see [Network security](../../network-security/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- For the complete installation, see the [Istio tutorial](../../../../tutorials/istio/index.md).
