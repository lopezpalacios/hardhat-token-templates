---
title: "Instances"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/instances
scraped_at: 2026-07-23T15:54:15.188Z
---

# Instances

An instance is a dedicated copy of the Kaleido platform configured through DevOps automation with all of the pre-requisite and cloud configuration needed to run the services.

All runtimes within an instance share some common infrastructure:

- One or more DNS zones that all fully-qualified domain names of account and service URLs exist within
- A database server for state storage (noting individual services have individual databases)
- An API Gateway for external traffic routing
- A Service catalog and deployment orchestration engine

> Learn more about the physical make-up of an instance in the [Architecture reference](../../architecture-reference/architecture/index.md) section.

Depending on your chosen deployment model or isolation-level, your dedicated instance might be co-located in the same cloud environment and/or kubernetes cluster as other instances.

Strong network security firewall policies ensure network and runtime isolation, orchestrated through Kubernetes, and enforced through native cloud networking facilities (AWS / Azure).

An instance can be further subdivided into multiple [accounts](../accounts/index.md), allowing logical partitioning of an instance between multiple security domains.

## DNS Zones[​](./index.md#dns-zones "Direct link to DNS Zones")

A DNS zone is a portion of the DNS namespace that is managed by an individual instance.

Cloud DNS zone configuration and TLS certificate management is configured such that any Fully-qualified Domain Name (FQDN) in that DNS zone will be routed to the instance.

For example if the DNS Zone is `myassetplatform.kaleido.cloud` then all of the following hostnames would be routed to it without any additional configuration:

- `myaccount.myassetplatform.kaleido.cloud`
- `myidp.myassetplatform.kaleido.cloud`
- `myservice.myassetplatform.kaleido.cloud`

This allows dynamic configuration of a `hostname` for an [account](../accounts/index.md), [identity provider](../identity-providers/index.md) or [service](../services/index.md) using the administration console or API, without additional DevOps coordination.

> Where you configure a `hostname` this is the first (single) segment of the `domain`. Such as `myaccount`, `myidp` or `myservice` in the above examples.

If multiple DNS Zones are bound to an Instance, then all Accounts and Services will be made available on all DNS Zones.
