---
title: "Runtimes"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/runtimes
scraped_at: 2026-07-23T15:54:16.415Z
---

# Runtimes

Runtimes are the highly available container instances that run the function of the services. They allow for controlling the performance, topology, and scalability of the underlying service(s).

CPU and Memory are allocated to runtimes using a **size** configuration. Certain runtime types may require persistent storage. The amount of storage can be configured where applicable.

Some runtimes might contain multiple individual containers, if required by the operation of the runtime. For example the Smart Contract Management runtime contains separate containers for the initiation/orchestration of builds, and the actual compilation of Smart Contracts.

### Deployment zones[​](./index.md#deployment-zones "Direct link to Deployment zones")

A runtime can be scheduled within various topologies - whether they define network, geographical, and/or computing boundaries. Deployment zones are configured by platform administrators for defining the boundaries of one more zones, allowing the platform users to choose from the different deployment zones when creating runtimes.

Subzones may be defined and provide the ability to further scope a runtime within a particular set, or subset, of boundaries.

> **NOTE**: Only certain runtime types, generally those which do not support [active/active high availability](./index.md#high-availability) and require [storage](./index.md#storage-types), allow for specifying a subzone.

Otherwise, runtimes are designed and orchestrated to spread and/or move as needed within their given deployment zone.

For example, the hosted Kaleido platform instances come equipped with a single deployment zone, identified by the region of the underlying Cloud Service Provider (CSP) i.e. AWS us-east-2. If the region has a concept of Availability Zones (AZ) within it, it will also have subzones for each AZ i.e. us-east-2a, 2b, 2c, etc.

Contact Kaleido support if you are interested in customized deployment zones for your runtimes on the hosted platform. If you are a software user, contact your platform administrator to define additional deployment zones and/or subzones for your runtimes.

### Storage types[​](./index.md#storage-types "Direct link to Storage types")

Runtimes requiring persistent storage can control the type of underlying storage, such as whether its block storage versus a networked filesystem, or the underlying throughput configurations, etc. Storage types are configured by platform administrators for defining presets of parameters for the underlying CSP cloud storage, and optional quota / limits for the runtimes. Platform users can then choose from the configured storage types when creating such stateful runtimes, and if the storage type allows for it, configure or increase the amount of storage it has allocated.

For example, the hosted Kaleido platform instances are configured with a single default storage type which uses autoscaling block storage limited to 100GiB per runtime (autoscaling rate limits apply).

> **NOTE**: Because block storage on CSPs generally has AZ affinity for where it was provisioned, it is recommended to specify [subzones](./index.md#deployment-zones) on stateful runtimes requiring storage if you wish to control what AZ your storage may be bound within.

Contact Kaleido support if you are interested in customized storage types for your runtimes on the hosted platform, or wish to modify your storage quota and rate limits. For software platform users, contact your platform administrators for configuring storage types to meet your performance and availability requirements.

### High availability[​](./index.md#high-availability "Direct link to High availability")

High availability (HA) is configured by default on all service runtimes.

Where active/active HA is supported by a service runtime, that service is deployed across all availability zones (AZ) of the underlying cloud platform.

Where active/passive HA is supported with a stateless runtime (using a remote database or cloud storage for state), that HA failover will automatically be configured across all AZs.

Some Web3 Chain Infrastructure runtimes require high performance local (SSD based) volumes for efficient operation. For example Blockchain and IPFS nodes. In these cases active/passive HA failover of an individual service runtime will be limited to a single AZ. This means that multiple service runtime deployments will be required for production resilience of the overall network.

Where active/active HA and horizontal scaling is performed across such runtimes, the Kaleido platform provides separate active/active gateway services to perform sticky-session aware load balancing of traffic across the runtime instances. Thus allowing you to achieve production grade multi-AZ resilience of data and transactions in Web3 networks.

> See documentation on each individual service type for details of the HA model of the underlying runtime and any considerations for resilience and scalability in production environments.
