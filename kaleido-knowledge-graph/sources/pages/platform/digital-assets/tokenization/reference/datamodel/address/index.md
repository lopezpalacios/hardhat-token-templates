---
title: "Address"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/address
scraped_at: 2026-07-23T16:09:23.432Z
---

# Address

An address may represent either an entity interacting with a blockchain, or a smart contract deployed to a blockchain.

In the case that an address represents a contract, it may also have children in the form of pools, NFTs, and fragments.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": null,    "created": null,    "updated": null,    "address": "0x81f46057aE935AED96DaF2B777609f3be97ebB26",    "displayName": "My Contract",    "description": "Example address of a deployed contract",    "info": {        "any": "data"    },    "contract": true,    "contractManager": {        "service": "s:t88jx08avs",        "build": "b574e0aa-e88c-462a-a8e7-41e791789a33"    },    "firefly": {        "namespace": "ff1",        "api": "contractapi"    },    "labels": {        "label1": "value1",        "label2": "value2"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `address` | The on-chain address/account identifier | `string` |
| `displayName` | Optional display name for the object. Supports any characters, can be changed after creation and does not need to be unique | `string` |
| `description` | Optional description of the object | `string` |
| `info` | Additional JSON info to store. Not indexed. Filter fields should be additionally stored as labels for efficient query | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `contract` | True if this address represents a smart contract (which can serve as a parent for pools, NFTs, and fragments) | `bool` |
| `contractManager` | If this address represents a smart contract, contains additional contract details provided by contract manager | [`AddressCMLinks`](./index.md#addresscmlinks) |
| `firefly` | If this address represents a smart contract, contains additional contract details provided by FireFly | [`AddressFFLinks`](./index.md#addressfflinks) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |

## AddressCMLinks[​](./index.md#addresscmlinks "Direct link to AddressCMLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `service` | Optional ID of the contract manager service containing the source of this contract | `string` |
| `build` | Optional ID of the contract manager build which represents the source of this contract | [`UUID`](../../simpletypes/index.md#uuid) |

## AddressFFLinks[​](./index.md#addressfflinks "Direct link to AddressFFLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `namespace` | Optional reference to a FireFly namespace where the contract is deployed | `string` |
| `api` | Optional reference to a FireFly API to interact with the contract | `string` |
