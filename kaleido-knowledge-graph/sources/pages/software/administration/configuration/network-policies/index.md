---
title: "Network policies"
source: https://docs.kaleido.io/software/administration/configuration/network-policies
scraped_at: 2026-07-24T12:51:33.383Z
---

# Network policies

Enable `NetworkPolicies` to isolate the platform control plane and manage environment and network communications.

---

## Enable network policies[​](./index.md#enable-network-policies "Direct link to Enable network policies")

Enable the `networkpolicies` option in the operator config values:

```
operator:  configYaml: |    enabledOptions:      - networkpolicies
```

and ensure you have the `networkPolicies.enabled` value set in the `platform-operator-options-rbac` chart values. See [Install the options RBAC](../../installation/operator/index.md#install-the-options-rbac) for more details.

---

## Platform isolation[​](./index.md#platform-isolation "Direct link to Platform isolation")

When enabled, the platform defines allowed **ingress** communications to isolate the control plane:

```
kubectl get networkpolicy | grep kaleidoplatform
```

Expected output:

```
kaleidoplatform-am               app.kubernetes.io/component=accessmanagerkaleidoplatform-apigw            app.kubernetes.io/component=apigatewaykaleidoplatform-instance-apigw   app.kubernetes.io/component notin (besunoderuntime)kaleidoplatform-operator         kaleido/instance-namekaleidoplatform-sm               app.kubernetes.io/component=servicemanager
```

---

## Environment isolation[​](./index.md#environment-isolation "Direct link to Environment isolation")

Each environment gets isolated policies allowing proper runtime-to-runtime flows:

```
kubectl get networkpolicy | grep environment
```

---

## Network peer-to-peer communications[​](./index.md#network-peer-to-peer-communications "Direct link to Network peer-to-peer communications")

Network policies manage peer-to-peer communications for blockchain networks:

```
kubectl get networkpolicy | grep network
```

---

## Istio service mesh[​](./index.md#istio-service-mesh "Direct link to Istio service mesh")

When running an Istio service mesh, enable the `istio` operator option alongside `networkpolicies`. Network policies are recommended even with Istio: they enforce isolation at the network layer (L3/L4) beneath Istio's application-layer authorization, for defense in depth. See [Network security](../../security/network-security/index.md).

---

## Performance considerations[​](./index.md#performance-considerations "Direct link to Performance considerations")

The platform creates `NetworkPolicies` per network and per environment per runtime type to maintain isolation and define allowed flows.

> **Note**: This can be performance intensive for large environments with many networks and runtimes. If using kube-proxy, run in either `ipvs` or `nftables` mode. An eBPF-based CNI for `NetworkPolicies` is recommended for best performance.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure pod scheduling](../pod-scheduling/index.md)
- [Configure resource limits](../resource-limits/index.md)
