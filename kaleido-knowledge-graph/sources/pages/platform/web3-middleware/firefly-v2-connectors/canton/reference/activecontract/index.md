---
title: "Active Contract"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/activecontract
scraped_at: 2026-07-23T15:54:57.984Z
---

# Active Contract

`ActiveContract` represents a contract currently active on the Canton ledger. It combines the contract identity, creation-event metadata, decoded arguments, and any interface views returned when the query specified an `interfaceId` filter. The [`queryActiveContracts`](../handlers/canton_query_active_contracts/index.md) handler returns an array of these objects.

### Example[​](./index.md#example "Direct link to Example")

```
{    "contractId": "00abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",    "templateId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd:Iou:Iou",    "packageName": "iou-model",    "createEvent": {        "eventId": "evt-01HN8JQXBQ8WQ5H9J4V6M0Z7TD",        "transactionId": "tx-01HN8JQXBQ8WQ5H9J4V6M0Z7TE",        "workflowId": "wf-01HN8JQXBQ8WQ5H9J4V6M0Z7TC",        "offset": "000000000000012345",        "timestamp": "2026-04-23T10:15:30Z",        "updateId": "upd-00000000000000000000000000000001",        "completionOffset": "000000000000012345"    },    "arguments": {        "issuer": "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",        "owner": "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654",        "currency": "USD",        "amount": "1000"    },    "signatories": [        "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789"    ],    "observers": [        "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654"    ],    "status": "ACTIVE",    "interfaceViews": [        {            "interfaceId": "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd:Splice.Api.Token.HoldingV1:Holding",            "packageId": "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd",            "packageName": "splice-api-token-holding-v1",            "moduleName": "Splice.Api.Token.HoldingV1",            "entityName": "Holding",            "viewValue": {                "owner": "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",                "amount": "1000.0"            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `contractId` | The Canton contract identifier. | `string` |
| `templateId` | The fully-qualified template identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageName` | The human-readable package name (e.g. `splice-api-token-holding-v1`) when available. | `string` |
| `createEvent` | Event metadata captured when the contract was created (event id, transaction id, offset, timestamp). | [`CreateEvent`](../createevent/index.md) |
| `arguments` | The contract arguments as a free-form JSON object, decoded from the Daml record. | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `signatories` | Parties who authorise creation and changes to this contract. | `string[]` |
| `observers` | Additional parties that are entitled to see this contract. | `string[]` |
| `status` | Status marker (`ACTIVE`) included for forward compatibility with archived snapshots. | `string` |
| `interfaceViews` | Interface view values populated when the query specified an interfaceId filter. | [`ContractInterface\[\]`](index.md#contractinterface) |

## ContractInterface[​](./index.md#contractinterface "Direct link to ContractInterface")

| Field Name | Description | Type |
| --- | --- | --- |
| `interfaceId` | The fully-qualified interface identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageId` | Package identifier that declares this interface. | `string` |
| `packageName` | Human-readable package name for the interface package, when available. | `string` |
| `moduleName` | Daml module that declares this interface. | `string` |
| `entityName` | Name of the interface within its module. | `string` |
| `viewValue` | The interface view value as decoded JSON (e.g. `HoldingView`). | [`JSONAny`](../simpletypes/index.md#jsonany) |
