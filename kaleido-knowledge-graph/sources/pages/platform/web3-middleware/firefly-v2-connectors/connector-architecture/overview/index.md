---
title: "overview"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview
scraped_at: 2026-07-23T15:55:08.866Z
---

# overview

[![Connector Architecture](../../../../../../assets/docs.kaleido.io/platform/assets/images/connector_architecture.drawio-1b284857facf0c722c57fcd8f70e20de.svg)](https://docs.kaleido.io/platform/assets/files/connector_architecture.drawio-1b284857facf0c722c57fcd8f70e20de.svg/)

FireFly v2 connectors are built entirely on the platform's [workflow engine](../../../workflowengine/index.md). Rather than hard-coding transaction and event handling logic, each flow is defined as a series of composable stages. This means every aspect of a connector from how a transaction is submitted to how an event triggers downstream actions can be inspected, modified, or extended.

The workflow engine executes these flows reliably at scale, handling state management, retries, and coordination across distributed systems. This architecture gives you production-grade infrastructure with the ability to customize behavior without writing low-level integration code.

Each connector offers ready-made patterns for transaction and event orchestration tailored to each blockchain ecosystem, while exposing a consistent API surface to your applications. Connector resources are configurable and custom combinations of resources can be created to support bespoke use cases.

The connector resources work together as follows:

- **Connector flows** define a set of stages to handle an operation. For example, an operation may be a transaction submission, and the stages in the connector flow may include gas estimation , signing and submitting that transaction to the chain. Connector flows are a type of workflow, and are processed by the platform’s workflow engine. See more details about [Connector flows](../connector-flows/index.md)
- Through **Configuration** a user controls connector's behavior at multiple levels, from global ecosystem settings down to individual transactions:

- **Ecosystem configuration** — Global settings for the blockchain ecosystem, including RPC endpoints, chain IDs, and network-specific defaults. These settings apply to all operations within the connector.
- **Configuration profiles** — Reusable sets of properties bound to connector flows, determining behavior like finality criteria, gas calculation strategies, or retry policies. Connectors come with out-of-the-box profiles for common use cases, but you can fine-tune these settings or create custom profiles when setting up the connector.
- **Per-transaction** — Overrides that can be specified at runtime, allowing individual transactions to use different settings (e.g., higher gas limits or different confirmation requirements) without changing the bound profiles.

See more details in the [connector flows](../connector-flows/index.md)
- **Event streams** listen to a filtered set of events from the chain or from a service within the platform. Streams can drive connector flows or deliver events directly to your application. For example, a new block event stream can notify a submission flow that a new block has been mined, allowing the flow to check whether the transaction has reached the required number of confirmations and move past the confirmation stage. Or a contract event stream can deliver token transfer events to your application for indexing or user notification. See more details about [Event streams](../streams/index.md)
- **Standard APIs** are a set of standard Web3 interfaces that a FireFly v2 connector provides out of the box so applications can talk to a blockchain via the connector. They are tailored for the specific ecosystem of the connector. Each standard API is scoped to a single connector and is itself a workflow that typically invokes one or more connector flows (as subflows) to perform on-chain work. Each standard API offers a swagger view and the option to download the API. See more details about [Standard APIs](../apis/index.md#standard-apis)
- **Custom APIs** can be created in addition to standard APIs, to provide an interface to a specific smart contract (or ecosystem equivalent logic) which is deployed to a given chain. See more details about [Custom APIs](../apis/index.md#custom-apis)
