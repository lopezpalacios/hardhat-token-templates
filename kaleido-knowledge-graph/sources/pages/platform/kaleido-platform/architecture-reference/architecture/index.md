---
title: "Architecture"
source: https://docs.kaleido.io/platform/kaleido-platform/architecture-reference/architecture
scraped_at: 2026-07-23T15:54:10.266Z
---

# Architecture

The following diagram serves to outline the core functional components of the Kaleido platform. These features and services are elaborated upon throughout this library of documentation.

[![Architecture](../../../../../assets/docs.kaleido.io/platform/assets/images/architecture-13ed4a86f35012968f070195455e6fd1.jpg)](https://docs.kaleido.io/platform/images/architecture.jpg/)

- OpenID Connect protocol (OIDC) provider backed user on-boarding with configurable account permissions.
- Platform resources (services, runtimes, network configurations etc.) and security credentials confined solely to their account.
- Platform and services are protected with basic authentication API keys or valid OAuth bearer token credentials controlled unilaterally by an account administrators. These include platform resources, signing keys, blockchain nodes and more.
- An account can reference multiple blockchain networks through network configurations, alongside other account-specific resources. No cross chatter or data leakage.
- Private transaction support via Ethereum clients with private state information residing in a separate Patricia state trie. Non-privy participants will be unable to decrypt transaction payload for execution.
- Optional node and service integrations available with native cloud services such as key management stores and backup utilities.
- Block explorer supports granular inspection of transactions, blocks and smart contracts, with source code verification supported.
- Operate as a centralized network with a single organization owning and operating platform resources, or as decentralized with shared ownership across multiple entities.
