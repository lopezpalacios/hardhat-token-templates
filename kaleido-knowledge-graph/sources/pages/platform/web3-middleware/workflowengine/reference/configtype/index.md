---
title: "Config Type"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/configtype
scraped_at: 2026-07-23T15:56:03.919Z
---

# Config Type

Config types define the schema of config profiles that can be passed to stages that require them.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ftx:abcde12345",    "created": "2020-01-02T03:04:05Z",    "updated": "2020-01-02T03:04:05Z",    "name": "type1",    "version": "1.2.3",    "description": "config type 1",    "schema": {        "type": "object"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | Name of the config type | `string` |
| `version` | Allows recording of a version for the type, to determine if an upgrade is required | `string` |
| `description` | Description for the config type | `string` |
| `schema` | OpenAPI compliant JSON Schema for the config profiles of this type | [`JSONAny`](../simpletypes/index.md#jsonany) |
