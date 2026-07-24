---
title: "Event streams"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/streams
scraped_at: 2026-07-23T15:55:09.849Z
---

# Event streams

Event streams listen for blockchain events and deliver them to your applications, business systems, or off-chain components. While [APIs](../apis/index.md) handle sending transactions to the blockchain, streams handle receiving events from it.

[![Event Streams](../../../../../../assets/docs.kaleido.io/platform/assets/images/connector_streams.drawio-e94e45c2a1a3d42649edb9f57d108b90.svg)](https://docs.kaleido.io/platform/assets/files/connector_streams.drawio-e94e45c2a1a3d42649edb9f57d108b90.svg/)

## How streams work[​](./index.md#how-streams-work "Direct link to How streams work")

A stream consists of

- event source
- transformation
- event processor

A stream continuously polls for events from the event source, maintains a checkpoint to track progress, applies any transformation specified and delivers events to the event processor. If the system restarts, the stream resumes from its last checkpoint, ensuring no events are missed.

Connectors provide event source handlers which are responsible for interacting with whatever backend makes sense for that ecosystem: a blockchain node's RPC interface, an indexing service, a dedicated event infrastructure, or any other source of blockchain data. This is an implementation detail hidden from the stream consumer.

The guarantee established between the consumer of the stream and the connector providing the event source, is that the events delivered will be in the order they have occurred on the blockchain.

Event processors can be one of 3 types

| Stream type | Behavior |
| --- | --- |
| `handler` | Delivers events to custom handlers that may integrate with external systems or other Kaleido services such as asset manager |
| `correlation` | Matches events to waiting transactions (e.g., confirmations) |
| `transactionDispatch` | Creates new workflow transactions from events and submit them to a specified workflow operation |

## How connectors leverage event streams[​](./index.md#how-connectors-leverage-event-streams "Direct link to How connectors leverage event streams")

Connectors provide a set of stream factories which are templates that define how to create streams for a particular purpose. Each connector provides stream factories appropriate for its ecosystem.

Examples across different ecosystems:

- **EVM chains** — Contract event logs, new block notifications
- **Solana** — Program account changes, token balances
- **Bitcoin chains** — New transactions by an address, UTXO changes for watched addresses

When you create a stream, you specify which factory to use and provide configuration (like which addresses to watch, or which event types to filter).

## Event streams for applications[​](./index.md#event-streams-for-applications "Direct link to Event streams for applications")

Event streams let your business systems subscribe to blockchain events they care about. Instead of polling the blockchain directly, your applications receive a reliable stream of filtered, decoded events.

It's essential to understand that there could be different levels of streams, from streams that provide raw blockchain data to streams that decode specific events and state data from smart contracts.

These event streams can drive common use cases such as:

- **Payment notifications** — A treasury system listening for incoming transfers to trigger reconciliation
- **Token activity** — A compliance system monitoring token transfers for reporting
- **Contract state changes** — An application reacting to state updates in a smart contract
- **Protocol events** — Monitoring DeFi protocol activity, NFT mints, or governance votes

Events are delivered reliably with at-least-once semantics. The stream maintains checkpoints so your system can reconnect and resume without missing events.

## Event-driven transactions[​](./index.md#event-driven-transactions "Direct link to Event-driven transactions")

Along with stream events to your applications, you can also stream them into the Workflow Engine to create transactions. This works by configuring:

1. A stream to listen for specific events
2. A transaction template that maps event data to API inputs
3. The workflow and operation to invoke

When an event arrives, the stream transforms it using the template and submits a transaction to the specified API. This enables reactive patterns like:

- Responding to on-chain events with follow-up transactions
- Building event-driven automation pipelines
- Triggering off-chain processes from blockchain activity

Since workflows are programmable, you can combine platform capabilities with your own custom logic such as adding validation, calling external services, or applying business rules before submitting the transaction.

## Configuration[​](./index.md#configuration "Direct link to Configuration")

Streams are configured through their stream factory's configuration type. Common options include:

- **Checkpoint position** — Where to start reading events from (e.g., from a specific block, or "latest")
- **Batch settings** — How many events to process at once, timeouts for batching
- **Filters** — Which events to listen for (addresses, event signatures, topics)

Like [connector flows](../connector-flows/index.md), streams can use [configuration profiles](../configuration/index.md) to manage this configuration.
