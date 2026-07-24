---
title: "Stacks"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/stacks
scraped_at: 2026-07-23T15:54:16.942Z
---

# Stacks

A stack is a collection of services within Digital Assets, Web3 Middleware or Chain Infrastructure.

Stacks provide guidance around the optimal relationships and architecture of services for specific use cases, business units or chain connections.

They also serve as a point of access control, allowing groups of users to be given access to all the services for a relevant use case.

Every resource created within a stack is created in the context of an [environment](../environments/index.md).

## Chain Infrastructure stacks[​](./index.md#chain-infrastructure-stacks "Direct link to Chain Infrastructure stacks")

Chain Infrastructure stacks define a connection into a blockchain or IPFS network through a collection of services designed to help manage and view transactions being processed to the network.

A Chain Infrastructure stack contains a logical grouping of nodes, along with rich block-indexing capabilities and an [EVM gateway](../../../chain-infrastructure/evmgateways/overview/index.md) that handles load balancing. Multiple Chain Infrastructure stacks can reference the same network configuration.

Chain Infrastructure has two stack subtypes for EVM-based networks:

- A **Besu stack** holds the Besu nodes and an optional internal EVM gateway used by in-cluster services.
- A **Blockchain application firewall (BAF) stack** holds only an EVM gateway with [fine-grained permissions](../../../chain-infrastructure/evmgateways/baf/index.md) enforced for external applications.

See the [EVM gateway overview](../../../chain-infrastructure/evmgateways/overview/index.md) for the full deployment model.

## Web3 Middleware stacks[​](./index.md#web3-middleware-stacks "Direct link to Web3 Middleware stacks")

Web3 Middleware stacks act as a data orchestration layer between off-chain databases and on-chain activity. They handle complex tasks such as getting data in and out with proper idempotency, sequencing, and retries. They are flexible across chains, ensuring that developers can leverage consistent APIs and data structures independent of the network in question.

At the center of each Web3 Middleware stack is Hyperledger FireFly, an enterprise-grade web3 engine featuring reliable transaction and event handling capabilities. FireFly includes pluggable solutions for identity and data storage making it an ideal choice for enterprise customers.

## Digital Assets stacks[​](./index.md#digital-assets-stacks "Direct link to Digital Assets stacks")

A Digital Assets stack manages the full lifecycle of digital assets at scale. They serve as the primary location to track addresses, index balance changes, create and enforce policies and trigger workflows in legacy systems.

They contain all of the tools necessary to create, manage, and track digital assets across chains, ensuring security and visibility across all network types.

## Stack access management[​](./index.md#stack-access-management "Direct link to Stack access management")

Permission to access stacks and the resources within them can be setup for user groups and applications in a similar manner as is done for [services](../../access-management/services/index.md). Account administrators have full access to stacks and can administer access to them. Permission to access a stack will mean that the user group or application will have **use** permission to the stack, and will be granted access to platform resources associated with the stack as follows:

- **view** permission of the stack
- **view** permission of all runtimes that are dedicated to the stack, where a dedicated runtime is one that has a direct association with only that stack and isn't used by services outside of the stack
- **view** permission of all network configurations that are referenced by the stack
- full **use** permission of all services within the stack - with access to the entirety of each service's API

Stack access and other access (i.e. service access) are independent of one another when enforcing permission to access a service, they are not cummulative. For example an application has **use** permission to access a stack and also has **fine-grained** permission to a service within that stack. When enforcing application access to that service's endpoint, because the stack **use** permission permits is more permissive than the service **fine-grained** permission then the service permission will be redundant and won't be enforced. The stack permission will be always be more or equally as permissive than any explicit service permission with respect to that service.

Refer to the access control model for [stacks](../../access-management/access-control-model/index.md#stacks) for access to stacks in the platform.
