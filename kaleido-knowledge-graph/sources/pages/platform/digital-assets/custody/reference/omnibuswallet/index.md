---
title: "Omnibus Wallet"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/omnibuswallet
scraped_at: 2026-07-23T15:53:41.999Z
---

# Omnibus Wallet

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wow:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "omnibus1",    "description": "Omnibus 1",    "color": "#abcdef",    "config": {        "virtualAccountBackend": "backend1",        "virtualAccountBackendType": "pool",        "virtualAccountBackendIdMapping": "jsonata.mapping",        "virtualAccountBootstrapMapping": "jsonata.mapping",        "virtualAccountLabels": null,        "depositAccountBootstrapMapping": "jsonata.mapping"    },    "primaryAssetId": "was:abcde12345",    "iconId": "wic:abcde12345",    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | The name of the omnibus wallet | `string` |
| `description` | The description of the omnibus wallet | `string` |
| `color` | A HTML color to associate with the omnibus wallet - randomly allocated if not supplied | `string` |
| `config` | Omnibus wallet configuration | [`OmnibusWalletConfig`](./index.md#omnibuswalletconfig) |
| `primaryAssetId` | ID of the primary asset definition for the omnibus wallet, which is used for the holdings of all virtual accounts and the reconciled totals | [`KID`](../simpletypes/index.md#kid) |
| `iconId` | The id of the icon associated with the omnibus wallet, if one has been uploaded | [`KID`](../simpletypes/index.md#kid) |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |

## OmnibusWalletConfig[​](./index.md#omnibuswalletconfig "Direct link to OmnibusWalletConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `virtualAccountBackend` | The backend to set for each virtual account created under this wallet | `string` |
| `virtualAccountBackendType` | The backendType to set for each virtual account created under this wallet | `string` |
| `virtualAccountBackendIdMapping` | JSONata mapping to generate the backendId for each virtual account, with access to the account, omnibus and asset objects | `string` |
| `virtualAccountBootstrapMapping` | JSONata mapping to use to bootstrap the datamodel upon creation of each new virtual account for this omnibus wallet - access to asset, omnibus & virtualAccount | `string` |
| `virtualAccountLabels` | Metadata for labels on virtual accounts within this omnibus wallet | [`VirtualAccountLabelMetadata\[\]`](index.md#virtualaccountlabelmetadata) |
| `depositAccountBootstrapMapping` | JSONata mapping to use to bootstrap the datamodel upon creation of each new deposit account for this omnibus wallet (runs against the backend of the asset) - access to asset, omnibus, virtualAccount & depositAccount | `string` |

## VirtualAccountLabelMetadata[​](./index.md#virtualaccountlabelmetadata "Direct link to VirtualAccountLabelMetadata")

| Field Name | Description | Type |
| --- | --- | --- |
| `labelName` | The name of the label this metadata is configured for | `string` |
| `displayName` | The display name for a matching label if configured | `string` |
