---
title: "Container networking"
source: https://docs.kaleido.io/software/administration/infrastructure/networking/cni
scraped_at: 2026-07-24T12:51:40.757Z
---

# Container networking

The platform runs on any [Container Network Interface (CNI)](https://www.cni.dev/) plugin. It integrates with the cluster's existing pod networking rather than requiring a particular CNI.

## Network policies[​](./index.md#network-policies "Direct link to Network policies")

The platform can dynamically manage native Kubernetes [`NetworkPolicy`](https://kubernetes.io/docs/concepts/services-networking/network-policies/) resources to isolate the platform control plane and control traffic between runtime workloads. This requires a CNI that enforces `NetworkPolicy`.

Enabling and tuning platform-managed network policies is covered in [network policies](../../../configuration/network-policies/index.md).

## kube-proxy[​](./index.md#kube-proxy "Direct link to kube-proxy")

If the cluster uses kube-proxy, run it in `ipvs` or `nftables` mode rather than the legacy `iptables` mode, for efficient service routing as the number of platform workloads and network policies grows.

## Chain infrastructure[​](./index.md#chain-infrastructure "Direct link to Chain infrastructure")

For chain infrastructure, prefer a CNI that assigns routable pod IP addresses from the cluster network, such as [AWS VPC CNI](https://docs.aws.amazon.com/eks/latest/best-practices/vpc-cni.html) or [Azure CNI Pod Subnet](https://learn.microsoft.com/en-us/azure/aks/concepts-network-azure-cni-pod-subnet), rather than an overlay network such as [Azure CNI Overlay](https://learn.microsoft.com/en-us/azure/aks/concepts-network-azure-cni-overlay) or the [OpenShift SDN](https://docs.openshift.com/container-platform/latest/networking/sdn/crd-overview.html). Routable pod addressing keeps multi-cluster peering between blockchain nodes straightforward.

Overlay networks are still supported for chain infrastructure, but can make multi-cluster peering more complex.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure [Ingress](../ingress/overview/index.md) for external access to the platform.
