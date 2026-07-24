---
title: "Tenancy & isolation"
source: https://docs.kaleido.io/platform/kaleido-platform/architecture-reference/tenancy
scraped_at: 2026-07-23T15:54:11.984Z
---

# Tenancy & isolation

Kaleido has robust processes implemented to ensure the proper protection of critical key materials, secure virtual networking, strong authentication schemes, highly available runtime components, firewalls and logical isolation, encrypted transport, cross-cloud tunneling and disaster recovery. The content in this section will explore these security and cloud architectural components, with an aim to address the core concerns of IT Ops professionals and organizational risk officers.

[![Tenancy model](../../../../../assets/docs.kaleido.io/platform/assets/images/tenancy_model-fd971856e8ac37d4cc4c950fb32e574d.png)](https://docs.kaleido.io/platform/images/tenancy_model.png/)

## Network layer[​](./index.md#network-layer "Direct link to Network layer")

- Cloud native load balancers - ELB (elastic load balancers) and NLB (network load balancers)
- Serves a CA-signed and validated certificate for identity and validation
- TLS secured allowing for connection over HTTPS
- Default DDoS protection via the cloud native infrastructure services

## Application layer[​](./index.md#application-layer "Direct link to Application layer")

- Connections are ultimately targeting the node ingress
- Nginx utilized for HTTPS calls
- HA Proxy utilized for WebSocket calls
- Application security credentials (strongly generated username password or validated identity provider access tokens) combinations authenticate access to the ingress
- Kaleido does not persist plaintext username secrets, rather a salted hash is kept and used for verification
- Verified calls are granted access to the isolated virtual network encapsulating the blockchain layer

## Instances and accounts[​](./index.md#instances-and-accounts "Direct link to Instances and accounts")

- Logical isolation per Kaleido platform instance
- Network policies are used to isolate multi-tenant virtual environments across a shared VM pool
- Support for fully-dedicated VMs is available upon request to Kaleido
- Nodes are able to peer and gossip securely within their isolated environment
- Firewalls ensure no data leakage across isolated environments
- Resources are confined solely to the account in which they are created. For example, application security credentials in account A are unusable in account B
- Option for secure integration with user-controlled native cloud services. File system and key encryption, log streaming, file system backups and private connections.
- REST API gateway available for idempotent at-least once delivery transaction submission
- Event streams on a per-method subscription within smart contracts can send customized event payloads to enumerated URLs

## Storage[​](./index.md#storage "Direct link to Storage")

- Elastic file system instances are mounted on nodes to support on-demand scaling
- The cloud native file systems come with default high availability and disaster recovery safeguards built in
- Dedicated directories of the elastic file systems are mounted and provisioned to each node ensuring data isolation in a shared virtual environment
- Key manager service integrations can be used to further encrypt anything written or mounted in the filesystem
