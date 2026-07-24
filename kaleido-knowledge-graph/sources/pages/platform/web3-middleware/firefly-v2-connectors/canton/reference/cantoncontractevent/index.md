---
title: "Canton Contract Event"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/cantoncontractevent
scraped_at: 2026-07-23T16:10:07.239Z
---

# Canton Contract Event

`CantonContractEvent` is the payload emitted by the `cantonContractEvents` event source for each contract lifecycle event (`created`, `archived`, `exercised`) observed on the Canton ledger. It carries contract identity, decoded arguments, transaction metadata, and optional [`interfaceViews`](../activecontract/index.md#contractinterface) when the stream subscribes by `interfaceIds`. See the [asset indexing](../../../../../using-the-platform/recipes/indexing/canton-indexing/index.md) guide for how these events are projected into the Asset Manager.

### Example[​](./index.md#example "Direct link to Example")

```
{    "eventType": "created",    "contractId": "00abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",    "templateId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd:Iou:Iou",    "packageId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd",    "packageName": "iou-model",    "moduleName": "Iou",    "entityName": "Iou",    "arguments": {        "issuer": "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",        "owner": "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654",        "currency": "USD",        "amount": "1000"    },    "offset": 12345,    "transactionId": "tx-01HN8JQXBQ8WQ5H9J4V6M0Z7TE",    "workflowId": "wf-01HN8JQXBQ8WQ5H9J4V6M0Z7TC",    "effectiveAt": "2026-04-23T10:15:30Z",    "updateId": "upd-00000000000000000000000000000001",    "completionOffset": "000000000000012345",    "createdEventBlob": "CgwIARIIY29udHJhY3QSCAoGEgRJb3VpGgQIAxoEaXNzdWVy...",    "synchronizerId": "global-domain::1220beef1234567890cafebabe1234567890abcdef1234567890deadbeef1234",    "signatories": [        "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789"    ],    "observers": [        "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654"    ],    "interfaceViews": [        {            "interfaceId": "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd:Splice.Api.Token.HoldingV1:Holding",            "packageId": "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd",            "packageName": "splice-api-token-holding-v1",            "moduleName": "Splice.Api.Token.HoldingV1",            "entityName": "Holding",            "viewValue": {                "owner": "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",                "amount": "1000.0"            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `eventType` | The lifecycle event type: `created`, `archived`, or `exercised`. | `string` |
| `contractId` | The Canton contract identifier. | `string` |
| `templateId` | The fully-qualified template identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageId` | Package identifier that contains the template. | `string` |
| `packageName` | Human-readable package name, when available. | `string` |
| `moduleName` | Daml module that declares the template. | `string` |
| `entityName` | Name of the template or interface within its module. | `string` |
| `arguments` | The contract arguments as a free-form JSON object, decoded from the Daml record. | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `choice` | Choice name for `exercised` events. Empty for `created` and `archived`. | `string` |
| `consuming` | Whether the exercise consumed (archived) the contract. Only meaningful for `exercised` events. | `bool` |
| `offset` | Ledger offset at which the event was observed. | `int64` |
| `transactionId` | Canton transaction identifier. | `string` |
| `workflowId` | Workflow identifier supplied by the submitter, if any. | `string` |
| `effectiveAt` | Record time (RFC 3339) at which the transaction was committed. | [`FFTime`](../simpletypes/index.md#fftime) |
| `updateId` | Canton update identifier (Ledger API v2). | `string` |
| `completionOffset` | Ledger offset at which the transaction completed. | `string` |
| `createdEventBlob` | Base64-encoded serialized contract blob. Only present for `created` events when `includeCreatedEventBlob` is enabled. | `string` |
| `synchronizerId` | The synchronizer (domain) that hosts the contract. Only present for `created` events. | `string` |
| `signatories` | Parties who authorise creation and changes to this contract. | `string[]` |
| `observers` | Additional parties that are entitled to see this contract. | `string[]` |
| `interfaceViews` | Interface view values populated when the stream subscribes by `interfaceIds`. | [`ContractInterface\[\]`](index.md#contractinterface) |

## ContractInterface[​](./index.md#contractinterface "Direct link to ContractInterface")

| Field Name | Description | Type |
| --- | --- | --- |
| `interfaceId` | The fully-qualified interface identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageId` | Package identifier that declares this interface. | `string` |
| `packageName` | Human-readable package name for the interface package, when available. | `string` |
| `moduleName` | Daml module that declares this interface. | `string` |
| `entityName` | Name of the interface within its module. | `string` |
| `viewValue` | The interface view value as decoded JSON (e.g. `HoldingView`). | [`JSONAny`](../simpletypes/index.md#jsonany) |
