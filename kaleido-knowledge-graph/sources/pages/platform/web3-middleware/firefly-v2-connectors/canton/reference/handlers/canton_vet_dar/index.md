---
title: "vetDAR"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_vet_dar
scraped_at: 2026-07-23T16:10:23.546Z
---

# vetDAR

Vets (approves) a previously uploaded package on a Canton participant, making it available for use in transaction submissions. Vetting is Canton's mechanism for a participant to declare which packages it accepts — a package must be vetted before contracts from its templates can be created or exercised on that participant.

The action takes a `packageId` and an optional `synchronize` flag. When `synchronize` is `true`, the call blocks until the vetting topology transaction has propagated across all known parties on the participant, ensuring the package is immediately usable. When `false`, vetting is fire-and-forget and may take a short time to propagate.

This is typically called after [`uploadDAR`](../canton_upload_dar/index.md) when `vetAllPackages` was not set during the upload.

Handler: `canton`

Action: `vetDAR`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `vetDAR` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `vetDAR` | Input for the vetDAR handler (approves a DAR package on the participant). | [`VetDARInput`](./index.md#vetdarinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**VetDARInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier to vet. Required. | `string` |
| `synchronize` | When true, vetting is synchronised across all known parties before the call returns. | `bool` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier that was vetted (echoed from the request). | `string` |
| `synchronize` | Whether vetting was requested to synchronise (echoed from the request). | `bool` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA220104` | `packageId is required` |
| `Failure stage` | `KA220103` | `Admin API client not configured` |
| `Failure stage` | `KA220107` | `VetDar failed: %!w(MISSING)` |
