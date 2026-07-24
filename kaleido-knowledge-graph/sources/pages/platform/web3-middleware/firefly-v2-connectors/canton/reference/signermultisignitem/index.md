---
title: "Signer Multi Sign Item"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/signermultisignitem
scraped_at: 2026-07-23T16:10:25.393Z
---

# Signer Multi Sign Item

`SignerMultiSignItem` mirrors the per-index value produced by the signer handler's `signMulti` action when writing into transaction state at `/signMulti/{idx}`. It is the input side of `collectSignaturesMulti`: one entry per resolved key, keyed by its index in `resolvedKeys`.

The connector only advances when every item reports `result: COMPLETE` and carries the expected signature bytes in `response`; partial or error items abort the submission with a hard failure.

### Example[​](./index.md#example "Direct link to Example")

```
{    "signature": "MEUCIQDabc123deadbeefcafebabe...signature-bytes-base64...",    "status": "complete"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Request identifier correlating this sign response to the original sign request. | `string` |
| `signature` | Base64-encoded signature bytes produced by the signer handler for this key. | `string` |
| `status` | Signing status for this item (e.g. `signed`, `error`). | `string` |
| `error` | Error message when signing for this item failed. | `string` |
