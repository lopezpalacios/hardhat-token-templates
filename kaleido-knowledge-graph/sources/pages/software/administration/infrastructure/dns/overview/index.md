---
title: "DNS"
source: https://docs.kaleido.io/software/administration/infrastructure/dns/overview
scraped_at: 2026-07-24T12:51:38.739Z
---

# DNS

The platform uses host-based routing, integrated with your [ingress](../../networking/ingress/overview/index.md), for account isolation, OIDC client flows, and dedicated service hostnames. DNS A or CNAME records resolving to the ingress address are therefore required for every managed hostname to be reachable and secured with [TLS](../../../security/tls-certificates/overview/index.md).

## External and internal DNS[​](./index.md#external-and-internal-dns "Direct link to External and internal DNS")

DNS serves the platform in two distinct places, and both must be correct:

- **External DNS** routes users and applications to the platform from outside the cluster. Host-based records resolve the platform's hostnames to the [ingress](../../networking/ingress/overview/index.md) address. Managing these records — automatically or by hand — is what the rest of this section covers.
- **Internal cluster DNS** (CoreDNS or kube-dns) resolves service-to-service traffic inside the cluster. The platform addresses its own services by their in-cluster FQDN, `<service>.<namespace>.svc.<cluster-domain>`, and the names in the internal mTLS certificate are built from the same cluster domain. If your cluster does not use the default `cluster.local`, set the cluster domain on the instance so service discovery and mTLS certificate names match — see [TLS certificates](../../../security/tls-certificates/overview/index.md).

## Wildcard records[​](./index.md#wildcard-records "Direct link to Wildcard records")

Allocating a dedicated subdomain per platform instance and using a wildcard record, with a matching wildcard certificate, is recommended for operational simplicity and isolation: new accounts and service hostnames resolve without creating a record for each one. This subdomain is the **platform host** configured on the ingress, such as `*.kaleidoplatform.<CLUSTER_DOMAIN>` — see [Ingress host routing](../../networking/ingress/overview/index.md#host-routing).

Records can be managed automatically by a controller, or maintained manually by your network administrators. Integrating installations across multiple clusters for distributed chain infrastructure requires additional DNS automation.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Manage records automatically with [External DNS](../externaldns/index.md).
- Or [manage DNS records manually](../self-managed/index.md).
