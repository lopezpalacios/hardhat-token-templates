---
title: "Activity"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/events-activities/activity
scraped_at: 2026-07-23T15:54:00.674Z
---

# Activity

An activity is a grouping construct for events and task invocations.

The object itself provides a place for you to store status of the activity, as well as being an anchor point for the events.

Activities enable complex event processing scenarios, such as situation detection as shown below.

[![Situation detection using activities](../../../../../../../assets/docs.kaleido.io/platform/assets/images/situation_detection-61e94911221c7b36e3fd40deb078e4fa.jpg)](https://docs.kaleido.io/images/situation_detection.jpg/)

In this scenario we aggregate two FireFly events A & B, which might be detected in any order.

Some examples:

- Events emitted from different blockchains - bridging and interop scenarios
- Off-chain data needs to be coordinated with on-chain events - privacy solutions, and system integration
- Events that occur due to parties performing separate tasks - such as approval and agreement workflows

Each event is arrives on its own *ordering context*, such as the blockchain event stream. This means the processing of the events might be happening in any order, or in parallel. So it is not safe for processing of one event to make decisions based on querying the status of processing of another event.

Instead the processing in the `Task` or application consuming each individual event, might do simple enrichment of the event with other information from the data model, and emit a new [Activity event](../activityevent/index.md).

> We refer to this kind of processing logic that processes a stream of events from a single source, as an `Indexer`

Then on a separate activity event subscription, with its own ordering context, another application or `Task` listens to these activity events.

Each time a new event arrives, your logic re-evaluates, with access to all events that have not been aggregated on the event thus far.

As well as containing the `id` of the Activity, each Activity event has a `topic` that is constructed as: `{activity_unique_name}/{event_name_unique_within_activity}`

Activity event subscriptions filter events using this `topic`.

> The unique `name` of your your `Activity` should be structured to allow you to easily subscribe to all activities that need to be processed to by the same handler - for example `assetbridge1_transfer_0xabcd12345`.

Once enough events have arrived, a situation can be detected such as a success/failure condition, or a requirement for additional processing.

The next step in processing can be initiated by:

1. Creating an asynchronous `invocation` of a task - with an `idempotencyKey` to ensure it is triggered once
2. Emitting further activity events, which are detected by other activity event subscriptions
3. Submitting a blockchain transaction to a smart contract, via Hyperledger FireFly

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "act:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "activity1",    "displayName": "Activity 1",    "description": "Coordinated activity 1",    "info": {        "any": "data"    },    "labels": {        "label1": "value1",        "label2": "value2"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | Name/identifier used for efficient creation and update of the object. Must be unique within the object scope. Must contain only safe characters. Cannot change | `string` |
| `displayName` | Optional display name for the object. Supports any characters, can be changed after creation and does not need to be unique | `string` |
| `description` | Optional description of the object | `string` |
| `info` | Additional JSON info to store. Not indexed. Filter fields should be additionally stored as labels for efficient query | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
