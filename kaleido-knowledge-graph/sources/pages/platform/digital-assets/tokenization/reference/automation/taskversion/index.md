---
title: "Task Version"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/taskversion
scraped_at: 2026-07-23T15:53:57.638Z
---

# Task Version

Each task version contains a definition of the `steps` that will execute in the task.

> Learn more in [Steps](../steps/index.md)

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "tv:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "2024.01.123",    "taskId": "tk:vwxyz98765",    "steps": [        {            "name": "step1",            "options": {                "function": "console.log(\"hello world\")"            },            "type": "javascript"        }    ],    "exampleInput": null,    "description": "Description of what the version does"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | The name of the version - we encourage a 1.2.3 parsable format (such as semver), and use a Calendar Versions 2022.6.0 (calver) by default | `string` |
| `taskId` | The ID of the task associated with this version | [`KID`](../../simpletypes/index.md#kid) |
| `steps` | The task steps to invoke - see documentation examples for full syntax | [`JSONObject\[\]`](../../simpletypes/index.md#jsonobject) |
| `exampleInput` | A sample value for the input of the task for this specific version | `string` |
| `description` | A description for this specific version of the task | `string` |
