---
title: "Config Profile"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/configprofile
scraped_at: 2026-07-23T16:11:05.406Z
---

# Config Profile

Config profiles are stored configuration that can be statically or dynamically attached to a workflow to adjust its behavior

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ftx:abcde12345",    "created": "2020-01-02T03:04:05Z",    "updated": "2020-01-02T03:04:05Z",    "configTypeId": "fct:abcde12345",    "name": "ns.config1",    "description": "example config",    "value": {        "some": "config"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `configTypeId` | ID of the config type that this config profile adheres to | [`KID`](../simpletypes/index.md#kid) |
| `name` | Name of the config profile | `string` |
| `description` | Description for the config profile | `string` |
| `value` | Value for the config profile, which must obey the schema of the config type | [`JSONAny`](../simpletypes/index.md#jsonany) |
