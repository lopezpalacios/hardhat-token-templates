---
title: "Policy"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/reference-policy/policy
scraped_at: 2026-07-23T15:53:50.123Z
---

# Policy

### Example[​](./index.md#example "Direct link to Example")

```
{    "name": "kaleido.policy.approval",    "displayName": "",    "description": "An approval policy that requires approval from one or more approvers before it reaches an allowed decision.",    "version": "",    "labelSchema": {}}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the policy | `string` |
| `displayName` | The display name of the policy, used for user interfaces | `string` |
| `description` | The description of the policy | `string` |
| `version` | The version of the policy, in Calendar Versions format e.g. 2022.6.0 (calver) | `string` |
| `transactionSchema` | JSON schema for the transaction to the policy | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `configSchema` | JSON schema for the configuration of the policy | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `configExample` | JSON example for the configuration of the policy | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `labelSchema` | JSON schema for the labels that this policy expects. This is a subset of JSONSchema, and describes the labels that are expected on the policy decision and task | [`PolicyLabelSchema`](./index.md#policylabelschema) |
| `tags` | Tags that describe the policy | `string[]` |
| `actions` | Actions that are supported by the policy | [`ActionSpec\[\]`](index.md#actionspec) |

## PolicyLabelSchema[​](./index.md#policylabelschema "Direct link to PolicyLabelSchema")

| Field Name | Description | Type |
| --- | --- | --- |
| `decision` | Labels that are expected on the policy decision | [`PolicyLabelDescriptor\[\]`](index.md#policylabeldescriptor) |
| `task` | Labels that are expected on the policy task | [`PolicyLabelDescriptor\[\]`](index.md#policylabeldescriptor) |

## PolicyLabelDescriptor[​](./index.md#policylabeldescriptor "Direct link to PolicyLabelDescriptor")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the label | `string` |
| `description` | Human readable description of the label | `string` |

## ActionSpec[​](./index.md#actionspec "Direct link to ActionSpec")
