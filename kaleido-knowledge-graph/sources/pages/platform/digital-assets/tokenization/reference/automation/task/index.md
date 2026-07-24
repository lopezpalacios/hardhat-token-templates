---
title: "Task"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/task
scraped_at: 2026-07-23T15:53:56.832Z
---

# Task

Tasks are a configurable construct used within the Kaleido platform that contain a series of steps that return some kind of result. Steps inside of a task are run sequentially, perform a single action, and can return some data. Tasks allow you to automate your processes using a mix of configurable on-chain and off-chain data.

> Learn more in [Tasks](./index.md)

Each task has a set of [Task versions](../taskversion/index.md). The set of `steps` that will be executed as part of the task, are contained in each [Task version](../taskversion/index.md).

Tasks have a `currentVersion`, which is the definition of the task that will execute if the task is referred to without a specific version.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "tk:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "task1",    "currentVersion": "2024.01.123",    "description": "Description of what the task is for"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | The name of the task | `string` |
| `currentVersion` | The currently activated version of the task - will be set automatically when task steps supplied in-line | `string` |
| `description` | A description for the task | `string` |
| `variableSet` | Optional reference by name or id of the variable set used by the task | `string` |
