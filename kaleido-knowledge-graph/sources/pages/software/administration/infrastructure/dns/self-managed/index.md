---
title: "Self-managed DNS"
source: https://docs.kaleido.io/software/administration/infrastructure/dns/self-managed
scraped_at: 2026-07-24T12:51:38.742Z
---

# Self-managed DNS

When [External DNS](../externaldns/index.md) is not available, create and maintain the platform's DNS records yourself, typically with your network administrators.

## Required records[​](./index.md#required-records "Direct link to Required records")

Point records at the address of the platform's ingress (its load balancer or controller address):

- **Wildcard (recommended)**: a wildcard A or CNAME record for the platform subdomain, such as `*.kaleidoplatform.<CLUSTER_DOMAIN>`. New accounts and service hostnames then resolve without further changes.
- **Without a wildcard**: at minimum, records for the initial account and identity provider hostnames, for example `account1.kaleidoplatform.<CLUSTER_DOMAIN>` and `idp1.kaleidoplatform.<CLUSTER_DOMAIN>`, plus a record for every account and service hostname created afterward.

A wildcard record and certificate are strongly preferred. Without them, a record and matching TLS certificate must exist for each new account and service hostname before it can be used, which prevents self-service creation.

## Keeping records in sync[​](./index.md#keeping-records-in-sync "Direct link to Keeping records in sync")

Ensure the record for a hostname exists before that hostname is used. Have a procedure to add records as new accounts and service hostnames are provisioned, or adopt [External DNS](../externaldns/index.md) to automate it.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Review [Ingress](../../networking/ingress/overview/index.md) in the context of DNS.
