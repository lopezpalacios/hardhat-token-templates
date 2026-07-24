---
title: "External signing"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/external-signing
scraped_at: 2026-07-23T15:54:55.815Z
---

# External signing

This guide covers the external signing flow — the `_interactive` API variant that uses externally-managed KMS keys to sign Canton transactions. Private keys never leave the KMS/HSM boundary.

> Prerequisites: Complete the [Canton connector](../index.md) guide first.

## Overview[​](./index.md#overview "Direct link to Overview")

When you upload a DAR, you choose the signing mode to generate either a `<name>_direct` or `<name>_interactive` API:

- **Using the UI** — [create a custom API](../../getting-started-with-connectors/index.md#3-create-a-custom-api), upload your DAR file, and check the **External signing** checkbox to generate the `_interactive` variant (unchecked = `_direct`)
- **Using the custom API** — create the API programmatically with the desired signing mode. See [Create API from DAR file](../../../../using-the-platform/getting-started/getting-started-canton/index.md#step-1-create-api-from-dar-file) for a full example.

To use both variants, create the API twice — once per signing mode.

Refer to the [introduction](../index.md) page for the details of using the different APIs.

The following sections will cover the steps to onboard external parties through the Kaleido platform and submit transactions via the interactive API, using the external parties as signatories.

## Environment setup[​](./index.md#environment-setup "Direct link to Environment setup")

To help illustrate the steps, we use the following environment variables:

```
export CONNECTOR_URL="<your-connector-url>"export API_USER="<your-api-user>"export API_KEY="<your-api-key>"# The interactive API name (generated from your DAR)export API_NAME="<dar-name>_interactive"# External party and its KMS key URIexport PARTY="<externally-onboarded-party-id>"   # e.g. ExternalBob::1220e613...export KEY_URI="<kaleido-key-uri>"               # e.g. k:aemojtv0xm
```

## Step 1: Onboard the external party[​](./index.md#step-1-onboard-the-external-party "Direct link to Step 1: Onboard the external party")

Before an external party can sign transactions, it must be onboarded to the Canton participant with its public key registered in the network topology. Party management is described in the [Canton nodes](../../../../chain-infrastructure/cantonnodes/overview/index.md).

After onboarding, the key must have a `canton_fingerprint` public identifier registered in the Key Manager so the connector can verify it matches the party at validation time.

> See [Digital Asset external signing onboarding docs](https://docs.digitalasset.com/build/3.4/tutorials/app-dev/external_signing_onboarding_lapi.html) for details.

## Step 2: Submit a command with the interactive API[​](./index.md#step-2-submit-a-command-with-the-interactive-api "Direct link to Step 2: Submit a command with the interactive API")

Use the `_interactive` API variant when a transaction needs to be signed by at least one external party.

Provide `keys` (Kaleido key URIs) alongside the standard `tx` object. The `tx` object follows the same [Transaction Spec](../reference/transactionspec/index.md) as direct submissions — it contains `actAs` parties, an ordered list of `CreateCommand` / `ExerciseCommand` entries, and optional fields for `readAs`, `synchronizerId`, `disclosedContracts`, and DAR `metadata`.

See [Transaction Spec](../index.md#transaction-spec) in the Canton connector overview for details.

Below is an example of a call to the interactive submission API:

```
curl -X POST "${CONNECTOR_URL}/api/v1/apis/${API_NAME}/api/create/Iou" \  -H "Content-Type: application/json" \  -u "${API_USER}:${API_KEY}" \  -d '{    "input": {      "keys": ["'"${KEY_URI}"'"],      "tx": {        "actAs": ["'"${PARTY}"'"],        "commands": [{          "create": {            "templateId": "<PackageId:Module:Entity>",            "createArguments": {              "issuer": "'"${PARTY}"'",              "owner": "'"${PARTY}"'",              "currency": "USD",              "amount": "100.00"            }          }        }]      }    },    "idempotencyKey": "interactive-create-'"$(date +%s)"'"  }'
```

The connector orchestrates the full pipeline automatically:

1. resolve-keys — resolves each key URI to its corresponding `keyIdentifier`, `keySpec`, and `canton_fingerprint` public identifiers
2. validate-tx — uses the [`validateTx`](../reference/handlers/canton_validate_tx/index.md) handler to validate the transaction offline (actAs non-empty, commands valid, packages deployed, resolved key fingerprints match actAs parties)
3. record-tx-payload — uses the [`recordTxPayload`](../reference/handlers/canton_record_tx_payload/index.md) handler to record transaction details and register the completion trigger
4. prepare-tx — uses the [`prepareTx`](../reference/handlers/canton_prepare_tx/index.md) handler to build the protobuf command and calls `PrepareSubmission` on the Canton node, returning `preparedTransaction` and per-key signing parameters (`payload`, `signingAlgorithm`, `signingFormat`)
5. sign — sends each key's `payload` to the platform's Key Manager Service via `signMulti` for all signatory parties. Algorithm is derived from `keySpec` (e.g., `ed25519` -> `eddsa_ed25519`)
6. execute-tx — uses the [`executeTx`](../reference/handlers/canton_execute_tx/index.md) handler to call `ExecuteSubmission` with the prepared transaction and all collected signatures

### Disclosed contracts[​](./index.md#disclosed-contracts "Direct link to Disclosed contracts")

Interactive submissions support `disclosedContracts` in the `tx` object, just like direct submissions. This is common in CIP-56 workflows where externally-signed wallets exercise choices on registry-owned contracts.

See [Disclosed contracts](../index.md#disclosed-contracts) for details and [`DisclosedContractInput`](../reference/transactionspec/index.md#disclosedcontractinput) for the field reference.

## Direct vs Interactive comparison[​](./index.md#direct-vs-interactive-comparison "Direct link to Direct vs Interactive comparison")

|  | `_direct` | `_interactive` |
| --- | --- | --- |
| Input | `tx` only | `keys` + `tx` |
| Downstream Canton API | `CommandSubmissionService.Submit` | `PrepareSubmission` + `ExecuteSubmission` |
| Stages | [`validateTx`](../reference/handlers/canton_validate_tx/index.md) -> [`recordTxPayload`](../reference/handlers/canton_record_tx_payload/index.md) -> [`submitTx`](../reference/handlers/canton_submit_tx/index.md) -> [`handleTxnConfirmed`](../reference/handlers/canton_handle_txn_confirmed/index.md) | resolve-keys -> [`validateTx`](../reference/handlers/canton_validate_tx/index.md) -> [`recordTxPayload`](../reference/handlers/canton_record_tx_payload/index.md) -> [`prepareTx`](../reference/handlers/canton_prepare_tx/index.md) -> sign -> [`executeTx`](../reference/handlers/canton_execute_tx/index.md) -> [`handleTxnConfirmed`](../reference/handlers/canton_handle_txn_confirmed/index.md) |
| `actAs` Parties | Local inside Canton participant node | External parties |
| Signing | Participant node signs internally | Parties sign independent of the participant node |

## Supported key specifications[​](./index.md#supported-key-specifications "Direct link to Supported key specifications")

| Key Spec | Signing Algorithm | Format | Signing Payload |
| --- | --- | --- | --- |
| `ed25519` | `eddsa_ed25519` | `message:rs` | Raw transaction hash |
| `secp256r1` | `ecdsa_256` | `digest:der` | SHA-256 of transaction hash |
| `secp256k1` | `ecdsa_256` | `digest:der` | SHA-256 of transaction hash |

The key spec is chosen during the external party's onboarding and must match the Key Manager's key type.
