---
title: "Signer Multi Resolve Item"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/signermultiresolveitem
scraped_at: 2026-07-23T15:55:03.787Z
---

# Signer Multi Resolve Item

`SignerMultiResolveItem` mirrors the per-index value produced by the signer handler's `resolveMulti` action when writing into transaction state at `/resolveMulti/{idx}`. It is the input side of `collectResolvedKeysMulti`: one entry per party, keyed by its index in the routing `actAs` list.

The connector only advances when every item reports `result: COMPLETE` and carries the expected `keyIdentifier` + `keySpec` in `response`; partial or error items abort the submission with a hard failure.

### Example[​](./index.md#example "Direct link to Example")

```
{    "keyIdentifier": "alice-key-01",    "keySpec": "ed25519",    "status": "complete"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | Key identifier returned by the signer handler's resolveMulti action, used to request signing. | `string` |
| `keySpec` | Key specification (e.g. `ed25519`, `ec-p256`) returned by the signer, used to pick the signing algorithm. | `string` |
| `publicKey` | Base64-encoded public key material returned by the signer handler. | `string` |
| `publicIdentifiers` | Additional public identifiers associated with the resolved key (e.g. Canton fingerprints). | `[]` |
| `status` | Resolution status for this item (e.g. `resolved`, `error`). | `string` |
| `error` | Error message when key resolution for this item failed. | `string` |
