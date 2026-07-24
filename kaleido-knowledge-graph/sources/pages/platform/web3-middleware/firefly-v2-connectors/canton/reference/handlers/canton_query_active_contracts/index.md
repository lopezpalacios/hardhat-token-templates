---
title: "queryActiveContracts"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_query_active_contracts
scraped_at: 2026-07-23T15:55:01.772Z
---

# queryActiveContracts

Queries the Active Contract Set (ACS) on a Canton participant via the `StateService.GetActiveContracts` gRPC call. This is a synchronous operation — it returns immediately with the matching contracts rather than going through the asynchronous workflow pipeline.

The action requires a `party` and accepts optional filters: `templateId` (fully-qualified or short `Module:Entity` format) and `interfaceId` (a Daml interface identifier — when present, the response includes decoded `interfaceViews` for each contract). An optional `activeAtOffset` parameter takes a point-in-time snapshot at a specific ledger offset instead of the current ledger end.

Returns an array of [`ActiveContract`](../../activecontract/index.md) objects with decoded contract arguments, creation metadata, and the count of matching contracts.

Handler: `canton`

Action: `queryActiveContracts`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `queryActiveContracts` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `queryActiveContracts` | Input for the queryActiveContracts handler (party, templateId, interfaceId filters, optional pointInTime offset). | [`QueryActiveContractsInput`](./index.md#queryactivecontractsinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**QueryActiveContractsInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `partyIds` | List of party identifiers to query as. If omitted, queries as any party. | `string[]` |
| `templateIds` | Optional list of template identifier filters (`PackageId:ModuleName:EntityName`, `#PackageName:ModuleName:EntityName`, or `ModuleName:EntityName`). | `string[]` |
| `interfaceIds` | Optional list of Daml interface identifier filters; when present the returned contracts include their interface view values. | `string[]` |
| `activeAtOffset` | Optional ledger offset at which the snapshot should be taken. Defaults to the current ledger end. | `int64` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `contracts` | The active contracts visible to the requesting party, matching the supplied filters. | [`ActiveContract\[\]`](index.md#activecontract) |
| `count` | The number of contracts returned in the contracts field. | `int` |
| `activeAtOffset` | The ledger offset at which this snapshot is accurate (echoed from the request, or the current ledger end if no offset was supplied). | `int64` |

**ActiveContract**

| Field Name | Description | Type |
| --- | --- | --- |
| `contractId` | The Canton contract identifier. | `string` |
| `templateId` | The fully-qualified template identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageName` | The human-readable package name (e.g. `splice-api-token-holding-v1`) when available. | `string` |
| `createEvent` | Event metadata captured when the contract was created (event id, transaction id, offset, timestamp). | [`CreateEvent`](./index.md#createevent) |
| `arguments` | The contract arguments as a free-form JSON object, decoded from the Daml record. | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `signatories` | Parties who authorise creation and changes to this contract. | `string[]` |
| `observers` | Additional parties that are entitled to see this contract. | `string[]` |
| `status` | Status marker (`ACTIVE`) included for forward compatibility with archived snapshots. | `string` |
| `interfaceViews` | Interface view values populated when the query specified an interfaceId filter. | [`ContractInterface\[\]`](index.md#contractinterface) |

**CreateEvent**

| Field Name | Description | Type |
| --- | --- | --- |
| `eventId` | Canton event identifier for the create event. | `string` |
| `transactionId` | Canton transaction identifier in which the contract was created. | `string` |
| `workflowId` | Workflow identifier supplied by the submitter, if any. | `string` |
| `offset` | Ledger offset at which the contract became active. | `string` |
| `timestamp` | Record time (synchronizer wall-clock) at which the creation was committed. | `string` |
| `updateId` | Canton update identifier (Ledger API v2) for the creation. | `string` |
| `completionOffset` | Ledger offset at which the creation completed, when different from the active offset. | `string` |

**ContractInterface**

| Field Name | Description | Type |
| --- | --- | --- |
| `interfaceId` | The fully-qualified interface identifier (`PackageId:ModuleName:EntityName`). | `string` |
| `packageId` | Package identifier that declares this interface. | `string` |
| `packageName` | Human-readable package name for the interface package, when available. | `string` |
| `moduleName` | Daml module that declares this interface. | `string` |
| `entityName` | Name of the interface within its module. | `string` |
| `viewValue` | The interface view value as decoded JSON (e.g. `HoldingView`). | [`JSONAny`](../../simpletypes/index.md#jsonany) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA220131` | `Invalid template ID: %!w(MISSING)` |
| `Retry` | `KA220113` | `Canton client not ready` |
| `Retry` | `KA220133` | `Failed to get ledger end: %!w(MISSING)` |
| `Retry` | `KA220134` | `Failed to call GetActiveContracts: %!w(MISSING)` |
| `Retry` | `KA220135` | `Error receiving from GetActiveContracts stream: %!w(MISSING)` |
