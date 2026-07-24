---
title: "Event streams"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/event-streams
scraped_at: 2026-07-23T15:56:01.742Z
---

# Event streams

Streams configure delivery of events from source, to a target.

Each stream is configured in 3 parts:

- **Event source** a provider runtime configured by the stream to detect particular events
- **Transform** optional formatting and filtering based on the event payload and / or topic string
- **Event processor** determines how the events will be handled by workflows, or applications

The workflow engine streams events directly from source to target, rather than duplicating storage of the events. Only a checkpoint is stored in the workflow engine itself.

It is the processor that decides whether and how to persist each event. Details of the different types of processor available are described below.

See [Stream](../reference/stream/index.md) for the full field specification.

## Event sources[​](./index.md#event-sources "Direct link to Event sources")

The event source determines where the stream gets its events. Two types of event source are supported:

### Handler[​](./index.md#handler "Direct link to Handler")

With the `handler` event source, events are emitted by a provider, such as a connector to a blockchain. The `config` passed to the handler determine which events are produced, and whether historical events are detected from previous history. Consult the documentation for the specific provider to understand the available configuration options.

### Transaction[​](./index.md#transaction "Direct link to Transaction")

With the `transaction` event source, events are sourced internally from transaction events within the workflow engine.

## Transform[​](./index.md#transform "Direct link to Transform")

Before propagating each event to the processor, it may undergo some filtering or transformation as defined in the `transform` section of the stream definition. There are 3 sections that are each optional and any combination of them may be provided and their effects are cumulative.

`filter` is applied first. Any events that do not pass the `filter` are not applied to `mapping` or `uniquenessPrefix`.

`mapping` occurs after filtering and can modify the payload (`data`), the `topic` or the `idempotencyKey` of the events.

`uniquenessPrefix` is applied at the end of the transformation after `mapping`.

### Filter[​](./index.md#filter "Direct link to Filter")

`filter` may be provided to perform rich filtering by inspecting the payload or topic string. Most event sources have the option of filtering at the point of polling from the source, and that is usually most efficient. However, in cases where the event source filtering is not expressive enough, the `filter` field in the `transform` section may be used instead of, or in addition to, the filtering configured on the event source.

`filter` includes a JSONata expression that can reference `topic` `data` and `idempotencyKey` and returns a boolean value. If it returns `true`, then the event is propagated to the processor. If it returns `false` then the event is not progagated to the processor. If it returns an error, or a non boolean value, then the filter expression is retried. If it continues to return an error or a non boolean value, then the stream is blocked. No further events will be propagated to the processor and no further calls are made to `poll` the event source.

### Mapping[​](./index.md#mapping "Direct link to Mapping")

Mapping includes a JSONata expression that can reference `topic` `data` and `idempotencyKey` and returns an object that will replace the event.

#### Example[​](./index.md#example "Direct link to Example")

If the event from the source has the following payload,

```
{    "namePart1": "foo",    "namePart2": "bar",    "size": "medium"}
```

But the processor needs to recieve

```
{    "id": "foo:bar",    "size": "M"}
```

Then the following JSONata may be provided

```
{    "topic":topic,    "idempotencyKey":idempotencyKey,    "data":{        "id": data.namePart1 & ":" & data.namePart2,        "size":    }}
```

> It is possible to modify the topic and idempotencyKey in the mapping. So if you do not want to modify them, then you must map the orginal topic and idempotencyKey as above.

### UniquenessPrefix[​](./index.md#uniquenessprefix "Direct link to UniquenessPrefix")

Optionally specifies a prefix to be added to the topic string. If the topic string was transformed by the Mapping expression, then this prefix is added to the output of the mapping.

## Event processors[​](./index.md#event-processors "Direct link to Event processors")

The event processor determines what happens with the events delivered by the source. Three types of event processor are supported:

### Handler[​](./index.md#handler-1 "Direct link to Handler")

The `handler` processor delegates event processing to an external handler running in a provider, in a similar fashion to how stage handlers process transactions. The stream delivers batches of events to the handler over WebSocket.

### Correlation[​](./index.md#correlation "Direct link to Correlation")

The `correlation` processor matches incoming events against in-flight transactions by topic.

The connection between transactions and events is established through **triggers**. When a workflow handler evaluates a transaction, it can register interest in a particular event topic by returning a trigger (using `WithTrigger` in the SDK). This creates an event matcher that records the transaction's interest in events on that topic. See [Triggered re-evaluation](../flowmodel/index.md#triggered-re-evaluation) in the flow model for more on how handlers register triggers.

When the correlation stream receives events, it looks up all pending event matchers whose topic matches any of the incoming event topics. For each match:

- If the event matcher is marked as **ephemeral**, the event is delivered in-memory to the transaction without being persisted. This is appropriate for high-frequency events where missing one is acceptable because a future event will arrive shortly.
- Otherwise, a **transaction event** is persisted, creating a durable record that the event occurred for that transaction.

In both cases, the matching transaction's event handler is triggered for re-evaluation. The workflow definition's [Events](../flowmodel/index.md#events) section determines which handler processes the event, based on the topic match defined in the workflow document. The event handler can then inspect the event data and transition the transaction to a new stage, update state, or take other actions.

> For correlation you must already have your stream configured, and your trigger set, before the event of interest occurs. We do not recommend using this pattern to correlate reply messages to asynchronous requests sent by a workflow, for these you should simply send an event directly to the transaction.

### Transaction dispatch[​](./index.md#transaction-dispatch "Direct link to Transaction dispatch")

The `transaction_dispatch` processor creates new asynchronous transactions from incoming events. Each event is mapped to a transaction input using a JSONata expression defined in the `transactionTemplate`. The template can build the workflow, operation, input data, and idempotency key using a combination of static data and the event payload. The resulting transactions are submitted to the workflow engine as new async transactions.

This processor is useful for scenarios where external events should automatically trigger new workflow transactions without requiring an explicit API call for each one.

## Checkpoints[​](./index.md#checkpoints "Direct link to Checkpoints")

Handler event sources maintain a **checkpoint** that tracks how far the stream has progressed through its event source. Each time the event source is polled, it returns a new checkpoint along with the events. The checkpoint is persisted after each batch of events is successfully processed.

On restart or reconnection, the stream resumes from the last persisted checkpoint, ensuring no events are missed or duplicated.

When retrieving a stream via the API (`GET`), the current checkpoint is included in the response. This provides visibility into the stream's progress and can be useful for monitoring and debugging.

## Creating streams[​](./index.md#creating-streams "Direct link to Creating streams")

Streams can be created and managed directly via the workflow engine API. However, [stream factories](../stream-factories/index.md) provide a much easier way to create streams by templating common configurations and managing the lifecycle of related streams together.

## Stream state[​](./index.md#stream-state "Direct link to Stream state")

The `state` field on a stream is computed at read time from the runtime status of the stream. It is not persisted.

| State | Meaning |
| --- | --- |
| `running` | `started` is `true` and the stream is actively polling and processing events. |
| `stopping` | `started` has been set to `false`, but the stream is still finishing its current poll/process cycle. |
| `stopped` | `started` is `false` and no polling or processing is occurring. |
| `retrying` | The stream is started, but the most recent poll, filter, or transform encountered an error. The stream will keep retrying automatically. |

## Stream lifecycle[​](./index.md#stream-lifecycle "Direct link to Stream lifecycle")

Streams support the following operations via the API:

- **Start / stop** — set `started` to `true` or `false` with a PUT or PATCH request.
- **Update** — change configuration fields (name, description, transform, event source config, inital checkpoint, etc.) with a PUT or PATCH request. If the stream is running, it is asynchronously stopped and restarted with the new configuration.
- **Reset** — reset the stream's [checkpoint](./index.md#checkpoints) back to the initial checkpoint obtained from the event source. The stream must be fully `stopped` before it can be reset. If the stream is still `stopping`, the reset request fails with a `409 Conflict` and can be retried. The new initial checkpoint is used for the next poll.
- **Delete** — remove the stream. A running stream is stopped asynchronously before deletion.

Updating a stream does not change its checkpoint. To re-process events from a different starting point, update the initial checkpoint configuration and then reset the stream.
