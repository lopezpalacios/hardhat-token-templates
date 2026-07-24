---
title: "Infrastructure"
source: https://docs.kaleido.io/software/administration/infrastructure/overview
scraped_at: 2026-07-24T12:51:43.136Z
---

# Infrastructure

The Kaleido platform installs into your own infrastructure with a small set of requirements, and is designed to run on any conformant Kubernetes cluster. This section describes what each part of that infrastructure must provide; the per-provider cluster tutorials give worked examples.

## Requirements[​](./index.md#requirements "Direct link to Requirements")

- **[Image registry](../image-registry/index.md)**: a private registry to mirror the platform images into.
- **[Kubernetes](../kubernetes/index.md)**: a conformant cluster to run the platform's workloads, with cluster-admin access to install its custom resource definitions.
- **[Networking](../networking/overview/index.md)**: container networking and an ingress controller to route external traffic to the platform.
- **[DNS](../dns/overview/index.md)**: records resolving the platform's hostnames to the ingress.
- **[Database](../database/overview/index.md)**: a PostgreSQL instance for platform and service state.
- **[Storage](../storage/overview/index.md)**: persistent storage for stateful runtimes, with optional object storage for large files.
- **[Identity provider](../identity-provider/index.md)**: an OIDC provider to authenticate administrative users, wired in under [Security](../../security/oidc/overview/index.md).

## Cloud integrations[​](./index.md#cloud-integrations "Direct link to Cloud integrations")

For production, the platform optionally integrates with cloud key management for encryption and signing (see [Security](../../security/overview/index.md)) and with object storage (see [Storage](../storage/overview/index.md)). These integrations are configured when setting up the platform and are not required for initial installation.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Access the software](../../accessing-software/index.md) and mirror the platform images.
- Continue to [Security](../../security/overview/index.md).
