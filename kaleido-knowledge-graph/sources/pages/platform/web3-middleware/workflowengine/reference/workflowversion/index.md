---
title: "Workflow Version"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/workflowversion
scraped_at: 2026-07-23T16:11:07.266Z
---

# Workflow Version

The workflow version stores a [Workflow Definition](../workflowdefinition/index.md) with an associated version.

Multiple versions can be associated with a [Workflow](../workflow/index.md) and one can be assigned as the `currentVersion`.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ftx:abcde12345",    "created": "2020-01-02T03:04:05Z",    "updated": "2020-01-02T03:04:05Z",    "name": "1.2.3",    "workflowId": "flw:abcde12345",    "description": "example.version",    "hash": "0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",    "operations": [        {            "name": "operation1",            "description": "Example operation",            "type": "asynchronous",            "stage": "stage1",            "stateUpdates": null,            "inputSchema": {                "type": "object"            },            "outputSchema": {                "type": "object"            }        }    ],    "stages": [        {            "name": "stage1",            "type": "pending",            "handler": "handler1",            "inputMap": {                "jsonata": "state.input",                "rego": ""            },            "configProfile": {                "type": "profileType1",                "name": "config1"            }        },        {            "name": "complete",            "type": "success",            "handler": ""        },        {            "name": "failed",            "type": "failure",            "handler": ""        }    ],    "subflows": [        {            "name": "subflow1",            "operation": "subflowOperation1",            "description": "subflow op 1",            "sequenceMap": {                "jsonata": "state.mapped.sequence",                "rego": ""            },            "inputMap": {                "jsonata": "state.forSubflow",                "rego": ""            },            "outputPath": "/subflow1",            "nextStage": "complete",            "errorStage": "failed"        }    ],    "events": [        {            "name": "event1",            "topicMatch": "prefix\\..*",            "handler": "handler1",            "inputMap": {                "jsonata": "state.input",                "rego": ""            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | The name of the workflow version | `string` |
| `workflowId` | The ID of the workflow | [`KID`](../simpletypes/index.md#kid) |
| `description` | The description of the workflow | `string` |
| `hash` | A content hash of the JSON representation of the workflow definition | `HexBytes32` |
| `hooks` | The list of resolved hooks configured on the engine | [`ResolvedHook\[\]`](index.md#resolvedhook) |

## ResolvedHook[​](./index.md#resolvedhook "Direct link to ResolvedHook")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the hook, affecting where it is inserted into the transaction flow |  |
| `workflowId` | The ID of the workflow that will be used for th hook. The current version of the workflow is used | [`KID`](../simpletypes/index.md#kid) |
| `operation` | The operation within the hook workflow that will be called as a subflow | `string` |
| `outputPath` | The location the output of the hook subflow will be stored into the parent workflow transaction | `string` |
