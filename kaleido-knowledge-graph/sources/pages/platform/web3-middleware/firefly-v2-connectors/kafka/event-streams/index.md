---
title: "Event Streams"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/kafka/event-streams
scraped_at: 2026-07-23T15:55:30.438Z
---

# Event Streams

The Kafka connector acts as an [event processor handler](../../../workflowengine/event-streams/index.md#event-processors) in the workflow engine's stream architecture. It receives event batches from streams and produces them to Kafka topics.

For full details on stream concepts -- event sources, transforms, processors, checkpoints, and the stream API -- see the [workflow engine event streams](../../../workflowengine/event-streams/index.md) documentation.

## Handler naming[​](./index.md#handler-naming "Direct link to Handler naming")

Each Kafka topic in the service [configuration](../configuration/index.md) registers an event processor handler with the workflow engine. The handler name follows the pattern:

```
kafka.producer.<kafka-topic>
```

For example, a service configured with `topics: ["blockchain-events"]` registers the handler `kafka.producer.blockchain-events`.

## Creating a stream[​](./index.md#creating-a-stream "Direct link to Creating a stream")

Create a stream through the workflow engine API that routes events to the Kafka connector's handler:

**`PUT /endpoint/{envId}/{wfeSvcId}/rest/api/v1/streams/{streamName}`**

### Example: EVM contract events to Kafka[​](./index.md#example-evm-contract-events-to-kafka "Direct link to Example: EVM contract events to Kafka")

This stream listens for ERC-20 `Transfer` events from an EVM connector and produces them to a Kafka topic:

```
{  "name": "erc20-transfers-to-kafka",  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "{evm-connector-provider}",      "config": {        "fromBlock": "latest",        "requiredConfirmations": 3,        "abi": [{          "type": "event",          "name": "Transfer",          "inputs": [            { "name": "from", "type": "address", "indexed": true },            { "name": "to", "type": "address", "indexed": true },            { "name": "value", "type": "uint256", "indexed": false }          ]        }],        "logFilters": [{          "eventSignatures": ["Transfer(address,address,uint256)"]        }]      }    }  },  "eventProcessor": {    "type": "handler",    "handler": {      "name": "kafka.producer.blockchain-events",      "provider": "{kafka-connector-provider}"    }  },  "started": true}
```

The `provider` values are the service identifiers (format: `s-{serviceId}` with colons replaced by dashes).

The `eventSource` configuration is specific to the source connector -- see the [EVM connector event streams](../../evm/streams/index.md) for the full set of options. The `eventProcessor` just needs the Kafka handler name and provider.

For filtering and transformation options, see [transforms](../../../workflowengine/event-streams/index.md#transform) in the workflow engine docs.

## Multiple topics[​](./index.md#multiple-topics "Direct link to Multiple topics")

Configure multiple Kafka topics in the [service configuration](../configuration/index.md) to route different event types to separate topics. Each topic gets its own handler:

```
kafka.producer.erc20-transfers     -> erc20-transfers topickafka.producer.governance-events   -> governance-events topic
```

Create a separate stream for each, pointing the event processor at the appropriate handler.

## Kafka partitioning[​](./index.md#kafka-partitioning "Direct link to Kafka partitioning")

The Kafka message key is set to the event's `topic` field (the workflow engine event topic, not the Kafka topic). With the default `consistent_random` partitioner, events with the same event topic land on the same partition, preserving ordering for events that share the same event topic value while still distributing load across partitions.

To change partitioning behavior, set the partitioner in the [service configuration](../configuration/index.md).
