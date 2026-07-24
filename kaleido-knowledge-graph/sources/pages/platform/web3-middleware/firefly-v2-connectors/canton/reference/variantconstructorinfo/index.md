---
title: "Variant Constructor Info"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/variantconstructorinfo
scraped_at: 2026-07-23T16:10:26.313Z
---

# Variant Constructor Info

Describes a single constructor in a Daml variant type, pairing the constructor name with its value type.

### Example[​](./index.md#example "Direct link to Example")

```
{    "name": "AV_ContractId",    "type": "ContractId"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Constructor name (e.g. AV_ContractId). | `string` |
| `type` | Value type for the constructor (e.g. ContractId). | `string` |
