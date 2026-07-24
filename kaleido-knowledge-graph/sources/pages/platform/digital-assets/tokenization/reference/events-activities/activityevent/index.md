---
title: "Activity Event"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/events-activities/activityevent
scraped_at: 2026-07-23T15:54:01.419Z
---

# Activity Event

Activity events are stored alongside the objects in the data model, but are special because they allow the triggering of additional custom processing.

Each event must be associated with an [activity](../activity/index.md). Activities allow events to be grouped together, so that they can be processed in the context of a business transaction or other aggregation logic.

Activity events are sequenced into the database in order, with a `sequence` number being allocated as part of the same atomic transaction that commits the other data model changes.

Activity events can then be queried just like any other data model object, or used to trigger logic with an activity event subscription.

> If you query events from within the Task Engine, you might not see a `sequence` number on events that have been created in the same batch as the `invocation` currently processing. The sequence number is not allocated until the very end of the batch for performance reasons.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "aev:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "event1",    "displayName": "Event1 1",    "description": "Activity Event 1",    "info": {        "any": "data"    },    "parent": {        "type": null    },    "topic": "activity1/event1",    "activity": "act:vwxyz98765",    "labels": {        "label1": "value1",        "label2": "value2"    },    "sequence": 12345}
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
| `parent` | Optional parent reference to another item, such as an asset or collection | [`EventParent`](./index.md#eventparent) |
| `topic` | By default this is auto-generated as ```{activity_unique_name}/{event_name}```. It can be overridden at creation time | `string` |
| `activity` | The activity the event is associated with | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `sequence` | Once a final event sequence has been established for the event, this field contains the numeric sequence number | `int64` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |

## EventParent[​](./index.md#eventparent "Direct link to EventParent")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the parent (address/asset/collection/nft/pool/fragment/data) | `"none"` `"address"` `"asset"` `"collection"` `"data"` `"fragment"` `"nft"` `"pool"` |
| `ref` | The ID or name of the parent in the asset data model | [`DataModelReference`](./index.md#datamodelreference) |

## DataModelReference[​](./index.md#datamodelreference "Direct link to DataModelReference")
