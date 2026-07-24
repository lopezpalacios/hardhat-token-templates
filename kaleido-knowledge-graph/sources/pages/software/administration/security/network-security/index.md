---
title: "Network security"
source: https://docs.kaleido.io/software/administration/security/network-security
scraped_at: 2026-07-24T12:51:53.862Z
---

# Network security

Restrict traffic into and within the cluster so the platform is reachable only where it needs to be.

## Perimeter[​](./index.md#perimeter "Direct link to Perimeter")

Only the ingress, or the load balancer in front of it, needs to accept external traffic, on port 443 (HTTPS). Configure your firewall or cloud security groups to allow inbound 443 to the ingress and deny other inbound paths into the cluster. See [Ingress](../../infrastructure/networking/ingress/overview/index.md) for how the platform is exposed.

## Network policies[​](./index.md#network-policies "Direct link to Network policies")

Network policies isolate the platform within the cluster and, paired with mTLS, provide defense in depth. There are two layers: a baseline that cluster or namespace administrators apply, and the per-service policies the platform manages.

> Network policies require a CNI that enforces them; see [Container networking](../../infrastructure/networking/cni/index.md).

### Cluster baseline[​](./index.md#cluster-baseline "Direct link to Cluster baseline")

Deny all ingress to platform pods by default, so only explicitly allowed flows are permitted:

```
apiVersion: networking.k8s.io/v1kind: NetworkPolicymetadata:  name: kaleidoplatform-default-deny  namespace: <NAMESPACE>spec:  podSelector:    matchExpressions:      - key: kaleido/instance-name        operator: Exists  ingress: []  policyTypes:    - Ingress
```

Then enable the platform-managed policies (below) so the platform defines the allowed service-to-service flows. The ingress controller must also be allowed to reach the API gateway; see [Ingress management](../../configuration/ingress-management/index.md).

Restricting **egress** requires care, since it varies with the services in use. A platform instance typically needs egress to the public internet (smart contract sources and cloud APIs), cluster DNS, and the database. Restrict egress in a development instance first, and work with your network administrators. A reference policy to adapt:

```
apiVersion: networking.k8s.io/v1kind: NetworkPolicymetadata:  name: kaleidoplatform-egress  namespace: <NAMESPACE>spec:  podSelector:    matchExpressions:      - key: kaleido/instance-name        operator: Exists  egress:    - to:        # public internet, for smart contract sources, static assets, and cloud APIs        - ipBlock:            cidr: "0.0.0.0/0"            except:              - "10.0.0.0/8"              - "172.16.0.0/12"              - "192.168.0.0/16"              - "169.254.0.0/16"        # intra-instance        - podSelector:            matchExpressions:              - key: kaleido/instance-name                operator: Exists        # cluster DNS        - namespaceSelector:            matchLabels:              kubernetes.io/metadata.name: kube-system          podSelector:            matchLabels:              app.kubernetes.io/component: coredns      # add allows for PostgreSQL, private cloud APIs, and other dependencies  policyTypes:    - Egress
```

### Platform-managed policies[​](./index.md#platform-managed-policies "Direct link to Platform-managed policies")

Enable the `networkpolicies` operator option so the platform isolates the control plane, each environment's runtimes, and each network's peer-to-peer traffic. See [Network policies](../../configuration/network-policies/index.md).

## With Istio[​](./index.md#with-istio "Direct link to With Istio")

Network policies are recommended even when running an Istio service mesh: they enforce isolation at the network layer (L3/L4) beneath Istio's application-layer authorization, for defense in depth. Enable both the `istio` and `networkpolicies` operator options. See [Istio gateway](../../infrastructure/networking/ingress/istio-gateway/index.md) and the [Istio tutorial](../../../tutorials/istio/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Enable platform-managed policies: [Network policies](../../configuration/network-policies/index.md).
