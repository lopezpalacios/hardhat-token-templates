---
title: "Overview"
source: https://docs.kaleido.io/platform/chain-infrastructure/evmgateways/overview
scraped_at: 2026-07-23T15:53:29.169Z
---

# Overview

## Introduction[​](./index.md#introduction "Direct link to Introduction")

An EVM gateway is a JSON-RPC reverse proxy that sits in front of one or more [Besu nodes](../../besunodes/running-nodes/index.md). It serves two purposes:

1. Routing requests amongst multiple nodes in a blockchain network within the same stack.
2. Enforce permissions on those requests, controlling which methods, contracts, signing keys, and event types each caller can use.

### Concepts[​](./index.md#concepts "Direct link to Concepts")

- **Besu network** - a [network configuration](../../nodenetworks/creating-networks-of-nodes/index.md) whose member nodes run Hyperledger Besu. See [Running Besu nodes](../../besunodes/running-nodes/index.md). Stacks attach to a network to share its chain state and node membership.
- **Stack** - a [grouping of related platform resources](../../../kaleido-platform/key-concepts/stacks/index.md) (nodes, gateways, indexers) that share a lifecycle. Every stack has a subtype that determines what it can contain.
- **Besu stack** - [Chain Infrastructure stack](../../../kaleido-platform/key-concepts/stacks/index.md#chain-infrastructure-stacks) that contains Besu nodes and an optional, internal EVM gateway for other servics. This is the stack that runs the chain itself.
- **Blockchain application firewall (BAF) stack** - a Chain Infrastructure stack that holds only an EVM gateway with permission enforcement turned on. It does not contain Besu nodes, but refers to a Besu stack
- **Fine-grained permissions** - Per-credential policy enforcement on the BAF gateway. Each request is evaluated against a Rego policy bound to the caller's application credential. See [Blockchain application firewall](../baf/index.md).

The two gateway patterns can be deployed together. Production environments typically need both.

| Pattern | Stack | Permissions | Used by |
| --- | --- | --- | --- |
| Internal gateway | A Besu stack alongside Besu nodes | Disabled | Block indexer, FireFly, EVMConnector, other in-cluster services |
| BAF gateway | A dedicated BAF stack | Required | External applications that need permission-controlled RPC access |

Both gateways point at the same Besu network. The BAF gateway discovers routable Besu nodes across stacks on that network and does not need to own any nodes itself.

For policy details and examples, see [Blockchain application firewall](../baf/index.md) and [Policy Examples](../policy-examples/index.md).

## Load balancing[​](./index.md#load-balancing "Direct link to Load balancing")

Platform EVM gateways provide built-in resiliency by routing transactions to a live node and improve throughput by distributing requests across the available nodes.

EVM gateways support sticky sessions. Methods that require a consistent node endpoint are routed based on previous requests, while methods that do not depend on a specific node are distributed across the network.

`eth_pendingTransactions` requires sticky routing because it must query the node holding the matching transaction pool. `eth_getBlockByHash` does not, because it returns the same result independent of the node that processes it.

## Creating an EVM gateway[​](./index.md#creating-an-evm-gateway "Direct link to Creating an EVM gateway")

Creating an EVM gateway requires the name of an existing network in the platform. Once at least one Besu node has been created on the same network, requests routed to the gateway are distributed across the nodes in the network.

A BAF gateway requires at least one Besu stack on the selected network to already expose routable nodes. The BAF stack does not contribute any nodes itself. Create the Besu nodes in a Besu stack on that network first, then configure the BAF stack to use the same network.

## Removing nodes from a network[​](./index.md#removing-nodes-from-a-network "Direct link to Removing nodes from a network")

When a node is deleted, the EVM gateway detects the removal and rebalances requests across the remaining nodes. This applies to both the internal gateway and the BAF gateway. The BAF gateway picks up the removal through the network membership label.

## Gateway topologies and use cases[​](./index.md#gateway-topologies-and-use-cases "Direct link to Gateway topologies and use cases")

### Internal gateway in a Besu stack[​](./index.md#internal-gateway-in-a-besu-stack "Direct link to Internal gateway in a Besu stack")

A Besu stack ships with a single optional EVM gateway. This is the gateway that platform and middleware services bind to:

- The block indexer reads blocks through it.
- FireFly v2 connectors send transactions through it.
- The EVMConnector targets it as the chain backend.
- Any future internal service that needs RPC against the chain.

Internal services connect to the internal gateway over mTLS inside the cluster and present no external identity. Enabling FGP on this gateway breaks the block indexer and any connector bound to it, because no Rego policy can be evaluated for an internal caller. Keep FGP off here.

If an external application needs permissioned access, do not enable FGP on the internal gateway. Create a BAF stack instead.

### BAF stack[​](./index.md#baf-stack "Direct link to BAF stack")

A BAF stack runs only an EVM gateway with FGP enforced. External applications connect to this gateway. Every request is evaluated against a Rego policy bound to the application credential, and only allowed requests reach the chain.

Use a BAF stack when:

- External applications need RPC access to the chain.
- Per-application policy control is required over which methods, contracts, or signing keys can be used.
- Validators and internal services must stay off the public traffic path.

A BAF stack does not contains Besu nodes, block indexer, or other middleware. It points at an existing Besu network, and the gateway discovers routable nodes on that network as backends.

backend| InternalGW InternalGW -->|reads| BlockIdx end

subgraph bafStack ["BAF stack"] BAFGW["EVMGateway FGP on"] end

RpcNode -->|member| besuNet BAFGW -->|"discovers routable RPC nodes"| besuNet ValNode -->|member| besuNet

AccessMgr["Access Manager"] BAFGW -->|policy eval| AccessMgr

Apps["External applications"] -->|policy-checked RPC| BAFGW Middleware["FireFly, EVMConnector, other middleware"] -->|bind to| InternalGW

```
Three stacks on one network:- **Validator stack.** Runs the validators that produce blocks. Validator nodes are typically marked non-routable so the EVM gateway will not include them as backends. No gateway in this stack.- **RPC stack.** Runs read-only nodes that serve JSON-RPC. Includes the internal EVM gateway used by middleware and the block indexer.- **BAF stack.** Runs a single EVM gateway with FGP. Discovers routable RPC nodes from the RPC stack as backends. External applications connect here.Why this topology:- Validators are not exposed to external traffic. A compromised application policy cannot reach the validators directly.- Internal services have a stable, unrestricted path to the chain through the internal gateway.- External applications go through a single, policy-enforced choke point with full audit and per-application Rego rules.- Adding more BAF stacks (for example, one per customer) is straightforward. Each is a separate stack pointing at the same network with its own policies.> The validator separation is a best practice for production but not a hard requirement. The platform does not prescribe it.### Topologies to avoidThree patterns to avoid:- **A single Besu stack with FGP enabled on the internal gateway.** The block indexer, FireFly, and any connector bound to that gateway will fail their RPC calls because they have no external identity. Existing deployments in this state should move external traffic onto a BAF stack and turn FGP off on the internal gateway.- **Two FGP gateways for the same set of external applications.** Pick one BAF stack as the policy enforcement point. Splitting policies across two gateways makes auditing harder.- **Middleware stacks bound to a BAF gateway.** Middleware services run as internal callers and have no policy identity. They must bind to an internal gateway.--- -->
```
