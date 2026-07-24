---
title: "Selected Key Info"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/selectedkeyinfo
scraped_at: 2026-07-23T16:10:24.469Z
---

# Selected Key Info

`SelectedKeyInfo` combines party information with the signer handler's resolve result, filtered to only the keys selected for the actAs parties. During `prepareTx`, the connector calls `SelectKeysForParties` to match resolved keys to actAs parties by `canton_fingerprint`, producing exactly one `SelectedKeyInfo` entry per actAs party.

Later stages (`signMulti`, `executeTx`) key off `keyIdentifier` when asking the signer to sign the prepared transaction, and use `keySpec` to pick the matching signature algorithm for Canton's `InteractiveSubmissionService`.

### Example[​](./index.md#example "Direct link to Example")

```
{    "party": "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",    "fingerprint": "1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789",    "keyIdentifier": "alice-key-01",    "keySpec": "ed25519"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `party` | The party the selected key belongs to. | `string` |
| `fingerprint` | The party's namespace fingerprint, matched from actAs parties. | `string` |
| `keyIdentifier` | The key identifier returned by the signer handler's resolveMulti action. | `string` |
| `keySpec` | The key specification (e.g. `ed25519`), used to pick the matching algorithm at sign time. | `string` |
