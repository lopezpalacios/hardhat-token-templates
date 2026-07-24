---
title: "State Update"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/stateupdate
scraped_at: 2026-07-23T16:11:06.329Z
---

# State Update

State updates record the changes to the state of the transaction in the order the occur in the workflow and subflows.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ftx:abcde12345",    "created": "2020-01-02T03:04:05Z",    "updated": "2020-01-02T03:04:05Z",    "position": 0,    "transactionId": "ftx:abcde12345",    "workflowId": "flw:abcde12345",    "operation": "operation1",    "sequence": "sequence1",    "stackDepth": 2,    "flowNode": "stages.stage1",    "nextStage": "stage2",    "stateUpdates": [        {            "op": "add",            "path": "/path/to/add",            "value": {                "some": "json"            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `position` | The relative position of the state update in the local database | `int64` |
| `transactionId` | The id of the transaction this state update is associated with | [`KID`](../simpletypes/index.md#kid) |
| `workflowId` | The ID of the flow or subflow that was being invoked when this state update occurred | [`KID`](../simpletypes/index.md#kid) |
| `operation` | The name of the operation that was being invoked in the flow when this state update was generated | `string` |
| `sequence` | Set if this state update occurred when executing in the context of a sequence | `string` |
| `stackDepth` | The depth of the flow invocation stack when this update occurred | `int` |
| `flowNode` | The construct in the flow that generated the update - an operation, subflow, stage or event | `string` |
| `nextStage` | The new stage at the end of applying this state update (cannot be combined with nextSubflow) | `string` |
| `nextSubflow` | The new subflow operation to invoke at applying this state update (cannot be combined with nextStage) | `string` |
| `stateUpdates` | A set of JSON Patch (RFC6902) state modification to apply to the state (may be empty) | [`PatchOp\[\]`](index.md#patchop) |
| `labels` | Labels written to the transaction as part of this state update, such as workflow-entry timestamps | `LabelMap` |

## PatchOp[​](./index.md#patchop "Direct link to PatchOp")

| Field Name | Description | Type |
| --- | --- | --- |
| `op` | The operation for the JSON Patch (per RFC6902, or 'jsonata') | `"jsonata"` `"add"` `"remove"` `"replace"` `"move"` `"copy"` `"test"` |
| `path` | The path for the JSON Patch operation (per RFC6902) | `string` |
| `from` | The from location for the JSON Patch (per RFC6902) | `string` |
| `value` | The value for the JSON Patch operation (per RFC6902) | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `jsonata` | When the 'op' is 'jsonata' this expression will be evaluated against the transaction before running an 'add' operation with the resulting value | [`JSONataExpression`](./index.md#jsonataexpression) |
| `location` | Patch applies to a non-default state location, such as the 'reducer' state that is made available across flows to run reducer functions across multiple queued transactions | `"workflow"` `"reducer"` |

## JSONataExpression[​](./index.md#jsonataexpression "Direct link to JSONataExpression")
