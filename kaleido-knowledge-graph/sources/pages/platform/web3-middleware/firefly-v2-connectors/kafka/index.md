---
title: "Kafka connector"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/kafka
scraped_at: 2026-07-23T15:55:28.866Z
---

# Kafka connector

The Kafka connector bridges the [workflow engine's](../../workflowengine/index.md) event stream system to Apache Kafka. It acts as an event processor, consuming event batches from streams and producing them onto configured Kafka topics. This enables external systems to receive blockchain events (and other workflow engine events) through standard Kafka consumers without any direct integration with the platform.

## How it works[​](./index.md#how-it-works "Direct link to How it works")

The Kafka connector does not interact with the blockchain directly. Instead, it plugs into the workflow engine as an **event processor handler**. Other [FireFly v2 connectors](../connectors-overview/index.md) source events from the chain and push them through the workflow engine's stream infrastructure. The Kafka connector picks up batches of events from those streams and produces them to Kafka.

```
sequenceDiagram    participant FC as FireFly v2 Connector    participant WFE as Workflow Engine    participant KC as Kafka connector    participant Broker as Kafka Broker    participant App as Consumer App    FC->>WFE: Event batch    WFE->>WFE: Filter + dedup    WFE->>KC: Filtered batch    KC->>Broker: Produce messages    Broker-->>KC: Delivery ack    KC-->>WFE: Batch acknowledged    Broker->>App: Consumer poll
```

1. A FireFly v2 connector detects on-chain events matching the stream's event source configuration.
2. The workflow engine applies the configured transform (filter and deduplication).
3. Matching events are delivered to the Kafka connector as a batch.
4. The connector serializes each event to JSON and produces it to the configured Kafka topic. The Kafka message key is the event envelope's `topic` field (the workflow engine event topic string), and the value is the full event envelope.
5. All messages in the batch are produced to the broker. The connector blocks until all delivery reports confirm success.
6. On success, the connector acknowledges the batch, and the workflow engine advances the stream checkpoint.
7. On failure, the batch is not acknowledged and the workflow engine redelivers it on the next cycle.

## Key characteristics[​](./index.md#key-characteristics "Direct link to Key characteristics")

- **One handler per Kafka topic** -- Each Kafka topic in the service configuration becomes a separate event processor handler named `kafka.producer.<kafka-topic>`. Streams reference these handler names to route events to the correct Kafka topic.
- **Batch-oriented** -- Events arrive in batches from the workflow engine. The connector produces all messages in a batch and waits for delivery confirmation before acknowledging.
- **At-least-once delivery** -- If producing fails, the batch is not acknowledged and will be redelivered. Consumers should handle potential duplicates.
- **Producer only** -- The connector does not consume from Kafka or push data back into the workflow engine.

## Event format[​](./index.md#event-format "Direct link to Event format")

Each event is produced as a JSON message to the Kafka topic. The message value is the full event envelope:

```
{  "idempotencyKey": "<unique identifier>",  "topic": "<event topic>",  "data": {}}
```

!!! note "Event `topic` vs Kafka topic" The `topic` field inside the event envelope is **not** the Kafka topic. It is the workflow engine's event topic -- a classifier set by the source connector (e.g. a chain ID and transaction hash). The Kafka connector uses this field as the **Kafka message key** for partitioning. The **Kafka topic** the message is produced to is determined by the handler name configured in the [event stream](./event-streams/index.md).

Here is an example of an EVM transaction event. The `data` field contains the block metadata, decoded smart contract events, full transaction receipt, and the transaction hash:

```
{  "idempotencyKey": "evm/3333/block/2274/0x49c4...d04a0/tx/0/0xe924...6b04",  "topic": "evm.3333.transactions.0xe924...6b04",  "data": {    "block": {      "hash": "0x49c4e8d765b708b12916bb779b72c88357270a94efc423713a3264ea0fad04a0",      "number": "2274",      "parentHash": "0xb7cfd6b4163446ee1a91bf81a0e714483701c822f19511a9526a00c34622e449",      "timestamp": "1774317983"    },    "chainId": "3333",    "decodedEvents": [      {        "address": "0xa55cae7d0ff375abec2cf8421e111fe667932cd7",        "data": { "value": "0" },        "logIndex": "0",        "signature": "Changed(int256)",        "solidityDef": "event Changed(int256 value)"      }    ],    "receipt": {      "blockHash": "0x49c4e8d765b708b12916bb779b72c88357270a94efc423713a3264ea0fad04a0",      "blockNumber": "2274",      "contractAddress": null,      "cumulativeGasUsed": "24848",      "effectiveGasPrice": "0",      "from": "0x5912104b3ea5650bc651c588d3673e641a52616a",      "gasUsed": "24848",      "status": "1",      "to": "0xa55cae7d0ff375abec2cf8421e111fe667932cd7",      "transactionHash": "0xe9240d85b97ed33eaec169742bad0b2860b25e5531d1f0fd3e1ffa941d706b04",      "transactionIndex": "0",      "type": "2"    },    "transactionHash": "0xe9240d85b97ed33eaec169742bad0b2860b25e5531d1f0fd3e1ffa941d706b04"  }}
```

Key fields:

| Field | Description |
| --- | --- |
| `idempotencyKey` | Unique identifier for deduplication, derived from the chain, block, and transaction |
| `topic` | Workflow engine event topic -- used as the **Kafka message key** for partitioning (not the Kafka topic) |
| `data` | Event payload from the source connector |

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configuration](./configuration/index.md) -- Creating the Kafka connector service and configuring broker connectivity
- [Event streams](./event-streams/index.md) -- Setting up streams to route events through the Kafka connector
