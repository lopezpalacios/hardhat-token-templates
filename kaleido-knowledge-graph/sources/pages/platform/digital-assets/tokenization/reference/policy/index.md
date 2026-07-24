---
title: "Policy"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/policy
scraped_at: 2026-07-23T15:54:02.703Z
---

# Policy

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "pc:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "policy1",    "currentVersion": "2024.01.123",    "description": "Description of what the policy is for"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | The name of the policy | `string` |
| `currentVersion` | The currently activated version of the policy - will be set automatically when a policy document is supplied in-line | `string` |
| `description` | A description for the policy | `string` |
