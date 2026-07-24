---
title: "Invocation"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/invocation
scraped_at: 2026-07-23T16:09:22.504Z
---

# Invocation

An Invocation is created each time a [Task](../task/index.md) is invoked.

The store of invocations shows the history of the tasks that have been invoked, including output from each invocation.

It also contains [Asynchronous task invocations](../../../automation/asyncinvocations/index.md) that have been queued to run on a pool of workers in the background.

### Types of invocation[​](./index.md#types-of-invocation "Direct link to Types of invocation")

Invocations can be created in the following ways, as represented by the `type` of the invocation:

- `api` - created via API - singularly, or in a batch for performance (includes invocation from another task)
- `subscription` - created by a subscription to an external event (from Hyperledger FireFly)
- `eventstream` - created by a subscription to an internal [Activity Event](../../events-activities/activityevent/index.md)

Events of type `subscription` or `eventstream` have a `parentId` that refers to the ID of the FireFly subscription or activity event subscription that performed the invocation.

API created subscriptions have a boolean `async` flag:

- `async: false`- the invocation of the Task happens in-line with the API call, and the result is returned
- `async: true` - the invocation is queued to a pool of workers for efficient background operation

> See [Asynchronous task invocations](../../../automation/asyncinvocations/index.md) for important usage information, including how to use the `idempotencyKey` field

### Status[​](./index.md#status "Direct link to Status")

The status of an invocation is as follows:

- `pending` - the invocation is eligible to execute
- `suspended` - the invocation has been manually suspended so it will not retry, but still holds the `idempotencyKey` and blocks any subsequent invocation on the same `activity`
- `failed` - the invocation has failed, and is not retrying. It is considered finished, and subsequent invocations on the same `activity` will proceed to execute
- `complete` - the invocation finished without error

The time of the last invocation, the time of the last error, and the last error message are all tracked on the invocation.

The `errorCount` is updated on each failure, and also passed to the invocation in the context when it runs.

> An invocation with `status: "pending"` and `errorCount > 0` is retrying.

### Actions[​](./index.md#actions "Direct link to Actions")

The following actions can be performed on an invocation:

- `suspend` - Move a pending invocation into suspended state, stopping any further retries, while leaving the activity blocked by this task so subsequent tasks do not execute.
- `resume` - Move an invocation from suspended state back into pending state
- `fail` - Move a pending invocation from any state into failed state, unblocking tasks subsequent on the activity, but not allowing re-use of the idempotency key.
- `replay` - Move an invocation from any state back into pending state - including completed and failed states

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "tk:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "idempotencyKey": "tx12345_dotask1",    "async": false,    "activity": "assetbridge1_transfer_0x12345",    "taskId": "tk:vwxyz98765",    "taskName": "task1",    "taskVersion": "2024.01.123",    "input": {        "data": "to pass to task"    },    "retryCondition": "\"true\"",    "type": "subscription",    "parentId": "fsb:vwxyz98765",    "status": "complete",    "result": {        "contentType": "application/json",        "jsonEncoding": "base64",        "data": "aGVsbG8gd29ybGQK",        "info": {            "extra": "info"        }    },    "errorCount": 5,    "invokedVersion": "2024.01.123",    "startTime": "2000-01-01T00:00:00Z",    "lastError": "2010-01-01T00:00:00Z",    "lastErrorText": "example error"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `sequence` | Numeric sequence identifier for the record in the database | `int64` |
| `idempotencyKey` | Each invocation entry must have a unique idempotency key. Re-use of an idempotencyKey results in a 409 'Conflict' HTTP response code, allowing apps to avoid task duplication | `string` |
| `async` | The task executes asynchronously in a worker pool, ordered against other invocations on the same activity. idempotencyKey and activity are mandatory when submitting an async invocation. | `bool` |
| `activity` | Invocations with the same activity are assured to be invoked sequentially. Use different activities to increase performance through parallel invocation | `string` |
| `taskId` | The ID of the task to invoke (optional on input if taskName specified) | [`KID`](../../simpletypes/index.md#kid) |
| `taskName` | The name of the task to invoke (ignored on input if taskId is specified) | `string` |
| `taskVersion` | Optionally specify an individual version of the task to invoke. If unset each time the task invokes/retries the latest version will be used | `string` |
| `input` | JSON data to pass into the task | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `retryCondition` | Optionally specify a condition for the retry of the invocation, using a JSONata expression. Use 'true' or 'false' to specify simple static conditions. By default the invocation will be retried indefinitely | `string` |
| `variableSets` | Optional reference by name or id of one or more variable sets that were passed into the task | `string[]` |
| `type` | The type of the invocation - whether it was submitted over an api, driven from a subscription, or as part of an indexer | `"api"` `"subscription"` `"eventstream"` |
| `parentId` | For invocation types where the idempotencyKey is scoped to a parent, such as a subscription, this is the ID of that parent object | [`KID`](../../simpletypes/index.md#kid) |
| `identity` | The resolved identity that will invoke this task, as extracted from the submitting API call | `string` |
| `identityContext` | Additional context associated with the identity | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `status` | The status of the invocation | `"pending"` `"suspended"` `"failed"` `"complete"` |
| `result` | Set to the output of the task on completion | [`InvocationResult`](./index.md#invocationresult) |
| `errorCount` | The number of times invocation has failed, if invocation has failed one or more times | `int64` |
| `invokedVersion` | The last version of the task invoked | `string` |
| `startTime` | The time the invocation started executing (if retried this will be the most recent attempt) | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastError` | The time of the last error, if invocation has failed one or more times | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastErrorText` | A text description of the last error, if invocation has failed one or more times | `string` |

## InvocationResult[​](./index.md#invocationresult "Direct link to InvocationResult")

| Field Name | Description | Type |
| --- | --- | --- |
| `contentType` | Used by a task to indicate the content type of the associated data | `string` |
| `jsonEncoding` | Specifies how the 'data' field has encoded by the task into the JSON field ('json','base64','hex') | `string` |
| `data` | The primary data output by the task - which might be JSON, or might be binary (encoded as hex/base64 per jsonEncoding field) | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `info` | Optional additional data included by the task, which is always encoded as a JSON object | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `context` | Optional response information that contains the full context used in the invocation of the task | [`JSONAny`](../../simpletypes/index.md#jsonany) |
