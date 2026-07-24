---
title: "Event processor"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/reference/event-processor
scraped_at: 2026-07-23T15:55:28.784Z
---

# Event processor

The HTTP connector acts as an [event processor handler](../../../../workflowengine/event-streams/index.md#event-processors) in the workflow engine's stream architecture. It receives event batches from streams and delivers them to the configured backend as JSON over HTTP via a webhook.

For full details on stream concepts, see the [workflow engine event streams](../../../../workflowengine/event-streams/index.md) documentation.

## Handler naming[​](./index.md#handler-naming "Direct link to Handler naming")

Each HTTP connector service registers a single event processor handler, `httpBatch`, with the workflow engine.

The destination comes entirely from the service [configuration](../../configuration/index.md), batches are sent as an HTTP `POST` to the configured backend `url`.

## Creating a stream[​](./index.md#creating-a-stream "Direct link to Creating a stream")

Create a stream through the workflow engine API that routes events to the HTTP Connector's handler:

**`PUT /endpoint/{envId}/{wfeSvcId}/rest/api/v1/streams/{streamName}`**

### Example: EVM contract events to an external API[​](./index.md#example-evm-contract-events-to-an-external-api "Direct link to Example: EVM contract events to an external API")

This stream listens for ERC-20 `Transfer` events from an EVM Connector and POSTs them to the backend configured on the HTTP Connector service:

```
{  "name": "erc20-transfers-to-http",  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "{evm-connector-provider}",      "config": {        "fromBlock": "latest",        "requiredConfirmations": 3,        "abi": [{          "type": "event",          "name": "Transfer",          "inputs": [            { "name": "from", "type": "address", "indexed": true },            { "name": "to", "type": "address", "indexed": true },            { "name": "value", "type": "uint256", "indexed": false }          ]        }],        "logFilters": [{          "eventSignatures": ["Transfer(address,address,uint256)"]        }]      }    }  },  "eventProcessor": {    "type": "handler",    "handler": {      "name": "httpBatch",      "provider": "{http-connector-provider}"    }  },  "started": true}
```

The `provider` values are the service identifiers (format: `s-{serviceId}` with colons replaced by dashes).

The `eventSource` configuration is specific to the source connector. See the [EVM Connector event streams](../../../evm/streams/index.md) for the full set of options as an example. The `eventProcessor` just needs the HTTP Connector's handler name and provider.

For filtering and transformation options, to form the request body, see [transforms](../../../../workflowengine/event-streams/index.md#transform) in the workflow engine docs.

## Event format[​](./index.md#event-format "Direct link to Event format")

The event processor sends each batch as a JSON array of event envelopes:

```
[  {    "idempotencyKey": "evm/3333/block/2274/0x49c4...d04a0/tx/0/0xe924...6b04",    "topic": "evm.3333.transactions.0xe924...6b04",    "data": {}  }]
```

| Field | Description |
| --- | --- |
| `idempotencyKey` | Unique identifier for deduplication, derived by the source connector (e.g. chain, block, and transaction) |
| `topic` | Workflow engine event topic, a classifier set by the source connector |
| `data` | Event payload from the source connector |

The `data` payload shape is defined by the event source. See the [EVM Connector event streams](../../../evm/streams/index.md) for an example. Requests carry an `X-Firefly-Request-ID` header end to end for correlation between the workflow engine, the connector's access logs, and the receiving API.

## Delivery semantics[​](./index.md#delivery-semantics "Direct link to Delivery semantics")

- The whole batch is one HTTP request: a JSON array of event envelopes (see the [event format](./index.md#event-format)).
- A `200`, `201`, or `202` response acknowledges the batch and advances the stream checkpoint.
- Any other status code, or a network failure after the configured transport [retries](../../configuration/index.md#in-line-retry-configretry), leaves the batch unacknowledged. The workflow engine then redelivers it.

> **Design your endpoint to be idempotent.** Delivery is **at-least-once**. The same batch can arrive more than once, for example if the response was lost or a transient network error occurred. Use each event's `idempotencyKey` to deduplicate. Bulk-upsert style APIs are the ideal target, since replaying the same batch converges to the same state.
