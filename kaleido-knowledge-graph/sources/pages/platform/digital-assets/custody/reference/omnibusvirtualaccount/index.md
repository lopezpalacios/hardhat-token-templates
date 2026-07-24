---
title: "Omnibus Virtual Account"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/omnibusvirtualaccount
scraped_at: 2026-07-23T16:09:17.874Z
---

# Omnibus Virtual Account

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wov:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "omnibusId": "wow:abcde12345",    "name": "account1",    "description": "Account 1",    "config": {        "transfers": {            "backend": "backend1",            "backendId": "virtual-account-000/virtual-pool",            "backendType": "pool"        }    },    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `omnibusId` | The ID of the omnibus wallet that contains this virtual account | [`KID`](../simpletypes/index.md#kid) |
| `name` | The name of the omnibus virtual account | `string` |
| `description` | The description of the omnibus virtual account | `string` |
| `config` | Configuration for the virtual account | [`OmnibusVirtualAccountConfig`](./index.md#omnibusvirtualaccountconfig) |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |

## OmnibusVirtualAccountConfig[​](./index.md#omnibusvirtualaccountconfig "Direct link to OmnibusVirtualAccountConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `transfers` | The backend configuration for querying a list of transfers for this asset | [`ConfigTransfers`](./index.md#configtransfers) |

## ConfigTransfers[​](./index.md#configtransfers "Direct link to ConfigTransfers")

| Field Name | Description | Type |
| --- | --- | --- |
| `backend` | The backend to use for querying transfers | `string` |
| `backendId` | Optional identifier for this asset in the backend - if the 'name' and 'protocolId' are insufficient | `string` |
| `backendType` | The translated to the 'parent.type' ('pool' or 'asset') on datamodel queries for transfers and balance changes. If unset, the query will select all entries for the 'asset' (instead of a 'parent.ref') | `string` |
