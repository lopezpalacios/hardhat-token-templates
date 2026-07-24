---
title: "EVM event streaming"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/overview
scraped_at: 2026-07-23T15:54:40.025Z
---

# EVM event streaming

Subscribe to EVM blockchain activity and deliver it reliably to your application using the EVM connector's event stream infrastructure. Event streams let you subscribe to on-chain activity — smart contract events, native transfers, and transaction outcomes — and receive it as an ordered, reliable stream. These recipes cover the most common patterns for building event-driven applications on EVM-compatible networks.

<details>
<summary>Good for</summary>

- Indexing ERC-20, ERC-721, and other token transfers in real time
- Detecting and responding to smart contract events
- Tracking native ETH or token transfers between addresses
- Monitoring transaction failures and reverts for alerting or retry logic

</details>

<details>
<summary>Works well with</summary>

- Asset Manager tasks and listeners (Digital Assets)
- Workflow Engine for multi-step event-driven orchestration
- Hosted providers for custom handler logic

</details>

<details>
<summary>Prerequisites</summary>

- A Web3 Middleware stack with an EVM connector configured
- A connected EVM network (public or private)
- Smart contract ABI if subscribing to contract events

</details>

## Recipes[​](./index.md#recipes "Direct link to Recipes")

These recipes use the **EVM connector**, part of the Web3 Middleware stack. The EVM connector exposes an event stream API that lets you subscribe to on-chain activity and receive it as a reliable, ordered stream of events — decoupled from individual transaction submission. You need a Web3 Middleware stack with an EVM connector configured, connected to an EVM-compatible network (public or private).

- [Smart contract events](../smart-contract-events/index.md) — subscribe to decoded log events emitted by your contracts
- [Indexing ERC-20 tokens](../indexing-erc20-tokens/index.md) — track transfer and approval events for fungible tokens
- [Indexing USDC on public networks](../indexing-usdc/index.md) — index a widely-deployed public token via an external RPC
- [Detecting reverted transactions](../detecting-reverted-transactions/index.md) — capture and handle failed transactions with revert reasons
- [Native ETH transfers](../native-eth-transfers/index.md) — subscribe to native value transfers without a contract event
