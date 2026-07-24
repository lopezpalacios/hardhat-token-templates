---
title: "Istio gateway"
source: https://docs.kaleido.io/software/administration/infrastructure/networking/ingress/istio-gateway
scraped_at: 2026-07-24T12:51:41.463Z
---

# Istio gateway

When the platform runs inside an [Istio](https://istio.io/) service mesh, an Istio gateway handles external traffic and the mesh secures pod-to-pod communication with mTLS. These responsibilities move from the platform to Istio.

To use an Istio gateway:

- **Disable platform ingress management.** An Istio Gateway and VirtualServices route external traffic to the API gateway. The platform host is still required so the platform can generate service URLs and OAuth redirect URIs.
- **Disable platform mTLS.** Istio's automatic mTLS secures traffic between workloads.
- **Optionally delegate network isolation to Istio.** PeerAuthentication and AuthorizationPolicy can replace platform-managed NetworkPolicies.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- For a full installation covering the gateway, mTLS, and platform configuration, see the [Istio tutorial](../../../../../tutorials/istio/index.md).
