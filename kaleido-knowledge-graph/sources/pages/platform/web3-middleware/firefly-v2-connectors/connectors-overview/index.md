---
title: "Connectors overview"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connectors-overview
scraped_at: 2026-07-23T16:10:31.976Z
---

# Connectors overview

A connector connects your business systems to a blockchain or DLT ecosystem. It handles how your transactions reach the chain and how chain events reach you. Think of it as the gateway through which your applications speak to the chain and the chain speaks back.

[![Connector Overview](../../../../../assets/docs.kaleido.io/platform/assets/images/connector_overview.drawio-1701f6af4b89bc0db6acec9a365e8d12.svg)](https://docs.kaleido.io/platform/assets/files/connector_overview.drawio-1701f6af4b89bc0db6acec9a365e8d12.svg/)

At its core, a connector handles two fundamental responsibilities:

- **Getting data onto the chain** — Expose APIs for your applications to call and orchestrate transactions through a reliable pipeline that handles preparation, ordering, signing, submission, and finality.
- **Getting data off the chain** — Configure listeners to filter blockchain activity by smart contracts, accounts, or assets, and stream matching events to your application in real-time.

### Getting data onto the chain[​](./index.md#getting-data-onto-the-chain "Direct link to Getting data onto the chain")

When your application needs to execute a blockchain transaction whether that's transferring a token, updating a smart contract, or recording an asset, the connector provides the interfaces to initiate that work and the pipeline to reliably deliver it to the chain.

#### APIs: How your application talks to the connector[​](./index.md#apis-how-your-application-talks-to-the-connector "Direct link to APIs: How your application talks to the connector")

Connectors expose two types of APIs that let your applications interact with the blockchain:

- **Standard APIs** provide ready-to-use interfaces for common blockchain operations. These include raw transaction submission, invoking smart contract methods, transferring native tokens and currencies, and other ecosystem-specific operations. Standard APIs give your applications immediate access to the chain without custom integration work.
- **Custom APIs** are generated from your own smart contracts or built to your specifications. Upload a smart contract and the platform automatically generates a typed API against it, letting your business logic speak to your Web3 contracts in a familiar Web2 style. You can also build fully custom APIs to expose exactly the operations your application needs.

Every API call supports **idempotency keys**, which are critical for reliable blockchain integration. When your application submits a transaction with an idempotency key, the connector guarantees that the same key will never result in duplicate transactions even if your application retries due to network timeouts, crashes, or uncertainty about whether the original request succeeded. This is essential for blockchain operations where a duplicate transaction could mean transferring funds twice or executing a contract method multiple times. Idempotency keys let you build robust, retry-safe integrations without the risk of unintended side effects on the chain.

#### Transaction pipeline: How data reaches the chain[​](./index.md#transaction-pipeline-how-data-reaches-the-chain "Direct link to Transaction pipeline: How data reaches the chain")

Once your application calls an API, the connector takes over and moves the transaction through a reliable pipeline:

1. **Prepare** — The connector translates your intent into the native constructs of the target ecosystem, assembling the transaction with the correct format, parameters, and gas estimates for the specific chain. This includes validating and throwing any errors as early as possible.
2. **Order** — The connector assigns the correct sequencing for the transaction. Different ecosystems use different mechanisms: nonces for EVM chains, sequence numbers for others, to ensure transactions are processed in the intended order and to prevent replay attacks.
3. **Sign** — The transaction is routed to the appropriate signing path, whether that's a Kaleido Key Management system that is backed by a cloud key management system, or a hardware security module.
4. **Submit and orchestrate** — The signed transaction is submitted to the chain. The connector handles retry logic and gas price adjustments to ensure the transaction is accepted by the network.
5. **Transaction finality** — The connector monitors the transaction until it reaches finality according to the rules of the specific ecosystem, whether that's a number of block confirmations, consensus acknowledgment, or other chain-specific criteria. All of this is configurable per connector and explained in more detail later.

This pipeline is critical in production environments where dropped or stuck transactions are unacceptable. The connector abstracts away the complexity of each ecosystem while giving you visibility and control over every stage.

### Getting data off the chain[​](./index.md#getting-data-off-the-chain "Direct link to Getting data off the chain")

Blockchain ecosystems are event-driven. Smart contracts emit events, state changes occur, and new blocks are mined. A connector gives you the tools to listen for exactly the data you care about and deliver it to your application.

#### Listeners: Filtering blockchain activity[​](./index.md#listeners-filtering-blockchain-activity "Direct link to Listeners: Filtering blockchain activity")

Rather than consuming a firehose of all blockchain activity, connectors let you configure listeners that filter down to the events that matter to your application:

- **Smart contract events** — Subscribe to specific events emitted by particular contracts, such as token transfers, approval changes, or custom business events defined in your contracts.
- **Account activity** — Monitor transactions involving specific addresses, whether tracking wallet activity, watching for incoming payments, or auditing account behavior.
- **Asset movements** — Track transfers and state changes for specific tokens or asset types across the ecosystem.

All of these filters are fully customizable, allowing you to combine criteria and tune the filtering to match your specific business logic. Listeners are configured declaratively: you define what you want to observe and the connector handles the mechanics of monitoring the chain. This includes how to decode events from custom smart contracts.

#### Event streams: Delivering data to your application[​](./index.md#event-streams-delivering-data-to-your-application "Direct link to Event streams: Delivering data to your application")

Once a listener captures matching events, the connector streams that data to your application through event streams:

- **Durable delivery** — Event streams are durable, meaning events are persisted and will not be lost if your application is temporarily unavailable. Your application must acknowledge receipt of events before the stream advances, ensuring no data is missed.
- **Reliable ordering** — Events are delivered in the correct sequence, so your application can trust the data it receives and process events in the order they occurred on chain.
- **Flexible destinations** — Stream events to webhooks, message queues, or other integration points that fit your architecture.
- **Indexed history** — Query historical events efficiently without re-scanning the blockchain, giving you both real-time and retrospective access to chain data.

Together, listeners and event streams form the inbound half of the integration pattern: transactions flow in through APIs, confirmations and events flow out through streams, and your business logic stays cleanly separated from the underlying blockchain mechanics.

### Configurable at every layer[​](./index.md#configurable-at-every-layer "Direct link to Configurable at every layer")

Each blockchain ecosystem has its own characteristics: different transaction models, confirmation semantics, gas mechanisms, and event structures. A connector is not a one-size-fits-all abstraction. Instead, it provides configuration at every layer of the stack:

- **Ecosystem-specific behavior** can be tuned to match the nuances of each chain, from gas estimation strategies to confirmation thresholds
- **Transaction flows** are fully programmable, allowing you to inject custom stages or compose subflows from multiple connectors.
- **Event processing logic** can be tailored to filter, transform, and route blockchain events based on your business requirements

This programmability is what makes the platform powerful. Rather than forcing your application to conform to a rigid integration pattern, connectors adapt to the specific demands of each ecosystem and each use case.

### Extensibility: Composing across connectors[​](./index.md#extensibility-composing-across-connectors "Direct link to Extensibility: Composing across connectors")

While each connector provides deep integration with a single blockchain ecosystem, the workflow engine enables you to compose workflows that span multiple connectors. This opens up powerful multi-chain patterns:

- **Cross-chain workflows** — Coordinate across multiple blockchains by listening for events on one chain and triggering actions on another, enabling bridge patterns, cross-chain settlements, and multi-ecosystem orchestration.
- **Aggregated views** — Query balances, asset holdings, or state across multiple chains and present a unified view to your application or end users.
- **Multi-chain business processes** — Orchestrate complex operations that span multiple ecosystems as part of a single business flow.

Because connectors share a common workflow foundation, composing them is straightforward. You define workflows that invoke connector flows from different ecosystems as subflows, and the workflow engine handles the coordination, state management, and error handling across all of them.

[Next](../getting-started-with-connectors/index.md), learn how to get started with FireFly v2 connectors – creating your first connector stack, deploying a set of ready-made connector resources, and submitting a transaction to the chain via an API.
