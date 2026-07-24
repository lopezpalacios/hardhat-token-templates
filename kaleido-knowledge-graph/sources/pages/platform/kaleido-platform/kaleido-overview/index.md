---
title: "Kaleido platform overview"
source: https://docs.kaleido.io/platform/kaleido-platform/kaleido-overview
scraped_at: 2026-07-23T15:54:12.271Z
---

# Kaleido platform overview

The Kaleido platform simplifies Web3 development for enterprises, ecosystems, and developers.

A modular, extensible platform uniting Digital Assets, Web3 Middleware, and Chain Infrastructure. With full runtime capabilities and powerful APIs, it streamlines development and enables institutional-grade blockchain solutions that integrate seamlessly with any ecosystem.

It offers a full spectrum of hosting options including Kaleido-hosted, dedicated cloud, and self-hosted to meet the specific tenancy and security requirements of customers.

Kaleido also provides addtional services and capability covering keystore, keys and smart contract management, that are complementary to the three products which expedite development processes and enable seamless integration with external systems.

[![Product overview](../../../../assets/docs.kaleido.io/platform/assets/images/productoverview-6e34ee0b843d5d07186ea002b2616cfc.png)](https://docs.kaleido.io/platform/images/productoverview.png/)

## Kaleido Digital Assets[​](./index.md#kaleido-digital-assets "Direct link to Kaleido Digital Assets")

[Digital Assets](../../digital-assets/overview/index.md) allows you to create and manage the full lifecycle of any digital asset on any network.

A composable tokenization solution enabling seamless creation and management across the full digital asset lifecycle at scale. Work with any asset type and connect to any global ecosystem, public or private.

It is designed to support any smart contract standard so that organizations can adapt with the ever-evolving web3 ecosystem and the needs of their business. The solution is built around a highly performant data model designed to help users build a comprehensive, automated view of their assets through the indexing of blockchain events, correlation between on and off-chain data, policies enforcement, report generation and more.

Digital Assets is a logical extension of Web3 Middleware, which serves as an orchestration layer for blockchain transactions and events.

## Kaleido Web3 Middleware[​](./index.md#kaleido-web3-middleware "Direct link to Kaleido Web3 Middleware")

Kaleido's [Web3 Middleware](../../web3-middleware/overview/index.md) enables seamless, scalable network integrations and transaction orchestration.

A powerful middleware layer with built-in key management and identity solutions, bridging on-chain and off-chain systems for seamless integration, transaction management, and data orchestration.

It is powered by [Hyperledger FireFly](https://hyperledger.github.io/firefly/) a microservice-based solution crafted to simplify development for enterprise-grade blockchain implementations. It efficiently manages the critical aspects of blockchain data transport and off-chain systems, ensuring data flows in and out with proper idempotency, sequencing, and retries.

It offers extensive key and smart contract management that integrates with the Web3 Middleware layer.

- The [key manager](../../web3-middleware/key-management/introduction/index.md) enables users to discover, create and work with keys used for signing in the platform. Advanced permissions are enabled to allow customers to map real world identities to specific keystore and key materials, then limit or restrict which actions they can take in the context of their blockchain network(s). The key manager is integrated across the platform to seamlessly sign transactions as they are processed.
- The [smart contract manager](../../web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) allows users to comprehensively manage their smart contracts from compilation to deployment, through to generating APIs and listeners against their deployed contracts. The service supports deployment and customization of Kaleido's own contract templates or upload and compilation of your own custom smart contracts through a variety of upload options. The platform is not opinionated on which Smart Contract(s) you choose to leverage, and the smart contract manager serves as a control plane to manage these assets as you scale.

With a strong focus on security, scalability, and resilience, bolstered by institutional-grade infrastructure and advanced custody options, Web3 Middleware provides connectivity to both public and private chains. These connections can be established directly with resources generated through Chain Infrastructure or via RPC URLs.

## Chain Infrastructure[​](./index.md#chain-infrastructure "Direct link to Chain Infrastructure")

Kaleido's [Chain Infrastructure](../../chain-infrastructure/overview/index.md) powers high-performance blockchain networks for the world’s most demanding applications

Launch and scale blockchain networks with enterprise-grade scalability, security, and flexibility. Meet diverse business needs with flexible hosting options and your choice of protocols.

Chain Infrastructure also includes public and private IPFS nodes, which can be seamlessly deployed alongside blockchain nodes and networks for convenient decentralized data storage.

Public nodes can be deployed and connected to through the platform, with advanced support for the configuration of each connection. This includes performance optimizations, gas management, retry logic and other configurations. Supported public nodes include:

- Polygon PoS
- Ethereum
- Bitcoin
- Avalanche

Kaleido also provides industry-leading capabilities to create and connect to your own chains, including private chains, consortium chains, app chains, and side chains. Private chain support exists for:

- Hyperledger Besu
- Quorum
- Hyperledger Fabric
- Corda

Load balancing and advanced permissioning are supported out of the box through the [EVM gateway service](../../chain-infrastructure/evmgateways/overview/index.md), which can be associated with any of the node(s) deployed within Chain Infrastructure.

A [block indexer service](../../chain-infrastructure/blockindexers/running-block-indexers/index.md) is also provided which allows users to view and browse the blockchain much like a block explorer. Block Indexers can be configured for nodes created within Chain Infrastructure.
