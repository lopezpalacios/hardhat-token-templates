---
title: "uploadDAR"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_upload_dar
scraped_at: 2026-07-23T16:10:22.618Z
---

# uploadDAR

Uploads a DAML Archive (DAR) file to a Canton participant via the Admin API. The DAR contains compiled Daml smart contract packages that define the templates, choices, and data types available on the ledger.

The action takes a base64-encoded DAR file and an optional description. When `vetAllPackages` is set to `true`, the participant automatically vets every package in the DAR for all parties — convenient for development but should be disabled in production where vetting should be explicit via [`vetDAR`](../canton_vet_dar/index.md).

On success, returns the `darIds` (all package identifiers in the archive) and `mainPackageId` (the primary package). The DAR must be uploaded and vetted on each participant before contracts from its templates can be created or exercised.

Handler: `canton`

Action: `uploadDAR`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `uploadDAR` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `uploadDAR` | Input for the uploadDAR handler (uploads a DAR file via the Admin API). | [`UploadDARInput`](./index.md#uploaddarinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**UploadDARInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `darFile` | Base64-encoded bytes of the DAR file to upload. | `string` |
| `description` | Free-form description stored alongside the upload. | `string` |
| `vetAllPackages` | When true, the participant auto-vets every package in the DAR for every party. Convenient for development; disable for production. | `bool` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `darIds` | Package identifiers contained in the uploaded DAR. | `string[]` |
| `mainPackageId` | Primary package identifier of the DAR (the first entry in darIds). | `string` |
| `mainPackageName` | Human-readable package name from the DAR manifest (e.g. `quickstart-0.0.1`). | `string` |
| `description` | Description that was stored with the upload (echoed from the request). | `string` |
| `vetAllPackages` | Whether auto-vetting was requested (echoed from the request). | `bool` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA220100` | `Missing darFile` |
| `Failure stage` | `KA220103` | `Admin API client not configured` |
| `Failure stage` | `KA220101` | `Failed to decode base64 DAR file: %!w(MISSING)` |
| `Failure stage` | `KA220105` | `Canton Admin API UploadDar failed: %!w(MISSING)` |
| `Failure stage` | `KA220106` | `No DAR IDs returned from upload` |
