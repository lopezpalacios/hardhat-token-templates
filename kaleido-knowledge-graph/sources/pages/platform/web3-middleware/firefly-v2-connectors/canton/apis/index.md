---
title: "APIs"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/apis
scraped_at: 2026-07-23T15:54:55.267Z
---

# APIs

The Canton Connector exposes both chain standard APIs for generic blockchain interaction and the ability to generate custom APIs from contract templates.

1. [Chain Standard API](../../connector-architecture/apis/index.md#standard-apis) — Generic operations for transaction submission and queries, DAR lifecycle management, including upload, vetting, and metadata extraction.
2. [Custom APIs](../../connector-architecture/apis/index.md#generated-apis) — Template-specific endpoints generated from DAR files for type-safe contract operations.

See [how APIs work](../../connector-architecture/apis/index.md#how-apis-work) for the general connector API model. The standard API handles generic submissions, queries, and package management. The custom APIs provide streamlined, type-safe endpoints for specific contract templates.

## Standard API (generic protocol-level operations)[​](./index.md#standard-api-generic-protocol-level-operations "Direct link to Standard API (generic protocol-level operations)")

The standard API (`canton`) provides generic operations that work with any DAML contract:

- Transaction operations — Use generic [`submitDirect`](../reference/handlers/canton_submit_tx/index.md) and [`submitInteractive`](../reference/handlers/canton_execute_tx/index.md) operations for flexible contract interaction.
- Queries — Query active contracts across templates.
- Package management - Upload DAR files and vet the packages. Extract metadata from the contract templates included in a DAR file.

Available operations:

| Operation | Type | Description |
| --- | --- | --- |
| [`/contract/submitDirect`](../reference/handlers/canton_submit_tx/index.md) | Asynchronous | Create contracts or exercise choices with direct signing. Requires metadata. |
| [`/contract/submitInteractive`](../reference/handlers/canton_execute_tx/index.md) | Asynchronous | Create contracts or exercise choices with interactive signing. Requires metadata. |
| [`/contract/query`](../reference/handlers/canton_query_active_contracts/index.md) | Synchronous | Query active contracts for a party, with optional template, interface, or point-in-time filters. |
| [`/dar/parseMetadata`](../reference/handlers/canton_parse_dar_metadata/index.md) | Synchronous | Extract template metadata from a base64-encoded DAR file |
| [`/dar/getMetadata`](../reference/handlers/canton_get_dar_metadata/index.md) | Synchronous | Fetch a DAR from the node by packageId and extract metadata |
| [`/dar/upload`](../reference/handlers/canton_upload_dar/index.md) | Asynchronous | Upload DAR file to Canton participant |
| [`/dar/vet`](../reference/handlers/canton_vet_dar/index.md) | Asynchronous | Vet (approve) a package on the ledger |

## Custom API (template-specific contract operations)[​](./index.md#custom-api-template-specific-contract-operations "Direct link to Custom API (template-specific contract operations)")

Custom APIs are generated from DAR files and create dedicated, type-safe endpoints for each template and choice in your DAR file:

- No DAR metadata required in transaction payloads — Type conversion is built into the generated workflow.
- Type-safe schemas — Input validation is based on exact DAML template fields.
- Template-specific endpoints — Each template and choice gets a dedicated endpoint, such as `/create/TransferFactory`, `/exercise/TransferFactory/TransferFactory_Transfer`.
- OpenAPI spec — Each custom API is accompanied by an OpenAPI specification for auto-completion and documentation.

Generated custom APIs support three operation categories:

| Category | Endpoint pattern | Type | Description |
| --- | --- | --- | --- |
| `create` | `/create/<Template>` | Asynchronous | Create a new contract instance |
| `exercise` | `/exercise/<Template>.<Choice>` | Asynchronous | Exercise a choice on an existing contract, including interface choices |

See [Flows](../flows/index.md) for stage-by-stage flow diagrams and subflow operations.

## Signing modes: direct vs. interactive[​](./index.md#signing-modes-direct-vs-interactive "Direct link to Signing modes: direct vs. interactive")

When generating a custom API from a DAR, the `signingMode` parameter controls which submission flow is used:

- `direct` (default) — Binds to the [submissionDirect flow](../flows/index.md#direct-submission-flow). The participant node signs on behalf of the party. Input requires `actAs` and `arguments`.
- Use the direct submission API when all `actAs` parties are locally hosted on the participant node.
- `interactive` — Binds to the [submissionInteractive flow](../flows/index.md#interactive-submission-flow). External signing is coordinated with the platform's Key Manager. Input requires a `keys[]` array with key URIs, in addition to `actAs` and `arguments`. See [External signing](../external-signing/index.md) for onboarding and key requirements.
- Use the interactive submission API when `actAs` includes externally managed parties whose keys live in Kaleido KMS.
- External signing is handled transparently by the interactive submission API, which orchestrates the underlying calls to prepare, sign and execute the transaction — no need to make separate calls for the prepare/sign/execute steps. See [External signing](../external-signing/index.md) for the full flow.
