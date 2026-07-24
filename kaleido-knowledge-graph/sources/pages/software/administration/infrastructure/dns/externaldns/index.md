---
title: "External DNS"
source: https://docs.kaleido.io/software/administration/infrastructure/dns/externaldns
scraped_at: 2026-07-24T12:51:38.498Z
---

# External DNS

[ExternalDNS](https://github.com/kubernetes-sigs/external-dns) is a Kubernetes controller that synchronizes DNS records to your DNS provider from cluster state. It removes the burden of keeping records in sync as the platform's hostnames change.

## Recommendation[​](./index.md#recommendation "Direct link to Recommendation")

Use ExternalDNS with its Ingress integration: it reads the address published on the platform's Ingress and maintains the corresponding record with your provider.

```
kubectl get ingress kaleidoplatform
```

The `ADDRESS` column shows the ingress address that ExternalDNS publishes as the wildcard record.

Whether the platform [reconciles the Ingress for you](../../networking/ingress/overview/index.md) or you [manage it yourself](../../../configuration/ingress-management/index.md), ExternalDNS keeps the record pointed at the current ingress address.

## Cloud provider setup[​](./index.md#cloud-provider-setup "Direct link to Cloud provider setup")

ExternalDNS setup for each provider is covered in the cluster tutorials:

- [AWS Route 53](../../../../tutorials/aws/index.md)
- [Azure DNS](../../../../tutorials/azure/index.md)
- [Google Cloud DNS](../../../../tutorials/google-cloud/index.md)
- [Alibaba Cloud DNS](../../../../tutorials/alibaba/index.md)

## Advanced use[​](./index.md#advanced-use "Direct link to Advanced use")

ExternalDNS can also run from Services and from its own DNSEndpoint custom resource. Review the [ExternalDNS documentation](https://kubernetes-sigs.github.io/external-dns/) with your network administrators to fit it to your requirements.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- If ExternalDNS is not available, [manage DNS records manually](../self-managed/index.md).
