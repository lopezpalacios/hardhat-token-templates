---
title: "Submission Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/submissionconfig
scraped_at: 2026-07-23T16:10:38.644Z
---

# Submission Config

### Example[​](./index.md#example "Direct link to Example")

```
{    "errorTypeMatchers": {        "gas_limit_error": {            "containsIgnoreCase": [                "intrinsic gas too low",                "insufficient gas",                "gas limit too low",                "intrinsic gas exceeds gas limit"            ]        },        "gas_price_error": {            "containsIgnoreCase": [                "underpriced",                "max fee per gas",                "max priority fee",                "gas price below minimum",                "could not replace existing tx"            ]        },        "signature_error": {            "containsIgnoreCase": [                "invalid sender",                "invalid signature",                "malformed signature",                "invalid chain id"            ]        }    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `errorTypeMatchers` | A map of submission error type to matcher configurations. Valid keys are gas_price_error, gas_limit_error, and signature_error. | `map[string]`[`ErrorTypeMatcherConfig`](./index.md#errortypematcherconfig) |

## ErrorTypeMatcherConfig[​](./index.md#errortypematcherconfig "Direct link to ErrorTypeMatcherConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `containsIgnoreCase` | Patterns to match against submission error messages (case-insensitive). If any pattern matches, the error is classified as this error type. | `string[]` |
| `minInterval` | Minimum interval between directing to the handling stage of this error type. Defaults to 2 minutes. | `FFDuration` |
