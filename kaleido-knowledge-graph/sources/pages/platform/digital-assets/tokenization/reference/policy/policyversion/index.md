---
title: "Policy Version"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/policy/policyversion
scraped_at: 2026-07-23T15:54:02.955Z
---

# Policy Version

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "pv:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "2024.01.123",    "hash": "93096584fd8a80f8a12fee3be11f417087bd448338ff9714f27fb0a399bb48c4",    "policyId": "pc:vwxyz98765",    "document": "package sample\nimport future.keywords.if\ndefault approved := false\napproved if input.user == \"admin\"",    "exampleInput": "{\"message\": \"world\"}",    "description": "Description of what the version does"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | The name of the version - we encourage a 1.2.3 parsable format (such as semver), and use a Calendar Versions 2022.6.0 (calver) by default | `string` |
| `hash` | Hash of the contents of the policy document | `Bytes32` |
| `policyId` | The ID of the policy associated with this version | [`KID`](../../simpletypes/index.md#kid) |
| `document` | A the policy document - in Rego language, from the Open Policy Agent (OPA) project | `string` |
| `exampleInput` | A sample value for the input of the policy for this specific version | `string` |
| `description` | A description for this specific version of the policy | `string` |
