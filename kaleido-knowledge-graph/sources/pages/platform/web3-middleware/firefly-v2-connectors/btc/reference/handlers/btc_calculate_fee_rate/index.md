---
title: "calculateFeeRate"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/handlers/btc_calculate_fee_rate
scraped_at: 2026-07-23T16:10:01.680Z
---

# calculateFeeRate

Calculate the correct fee rate to use based on the current market conditions, and the configuration profile supplied

Handler: `btc`

Action: `calculateFeeRate`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `source` | Sources of fee rates, applied in order | [`FeeRateSourceConfig`](./index.md#feeratesourceconfig) |
| `autoIncrement` | Optionally auto-increment after the first fee rate estimation, rather than continually monitoring the fee market | [`FeeRateAutoIncrementConfig`](./index.md#feerateautoincrementconfig) |
| `maxFeeRate` | Configure a maximum fee as a safety protection. Must be explicitly disabled if you do not want to configure a safety limit | [`FeeRateMaxConfig`](./index.md#feeratemaxconfig) |

**FeeRateSourceConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `fixedFeeRate` | Specify a fixed fee rate. Takes priority if specified | [`FixedFeeRateConfig`](./index.md#fixedfeerateconfig) |
| `feeOracleAPI` | Query a REST API based fee oracle for the market fee rate. Takes priority over RPC endpoint if specified | [`FeeOracleConfig`](./index.md#feeoracleconfig) |
| `rpcEndpoint` | Use the RPC method 'estimatesmartfee' to determine the market fee rate. Enabled by default | [`RPCEndpointConfig`](./index.md#rpcendpointconfig) |

**FixedFeeRateConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable a fixed fee rate | `bool` |
| `satVb` | Fee rate in satoshis per virtual byte (sat/vB). Mutually exclusive with btcKvB | `Number` |
| `btcKvB` | Fee rate in Bitcoin per kilo-virtual byte (BTC/KvB). Mutually exclusive with satVb | `Number` |

**FeeOracleConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable query of a fee rate oracle API | `bool` |
| `enableRPCEndpointFallback` | If the fee oracle is unavailable or misconfigured, then fallback to using the RPC API | `bool` |
| `cache` | Cache configuration for the feeRate returned by this specific configuration of the fee oracle | [`CacheSettings`](./index.md#cachesettings) |
| `body` | A fixed payload to submit for POST payloads to a fee oracle API | `string` |
| `method` | HTTP method | `string` |
| `responseTemplate` | Specify a JSONata template to return the value in either sat/vB or BTC/KvB depending as appropriate to the fee oracle API in use | [`ResponseTemplateConfig`](./index.md#responsetemplateconfig) |
| `url` | URL for the fee rate oracle API | `string` |
| `proxyURL` | URL of a proxy server to use for connections | `string` |
| `requestTimeout` | Maximum time any individual request can take | `FFDuration` |
| `idleTimeout` | Time to leave idle connections in the connection pool | `FFDuration` |
| `maxIdleTimeout` | Maximum time to leave idle connections in the connection pool | `FFDuration` |
| `connectionTimeout` | HTTP connection timeout | `FFDuration` |
| `expectContinueTimeout` | Time to wait for the first response from the server after connecting | `FFDuration` |
| `authUsername` | Username for the HTTP/HTTPS Basic Auth header | `string` |
| `authPassword` | Password for the HTTP/HTTPS Basic Auth header | `string` |
| `requestsPerSecond` | Requests per second | `int` |
| `burst` | Burst | `int` |
| `retry` | Whether to automatically retry failed HTTP requests | `bool` |
| `retryCount` | Maximum number of times to retry | `int` |
| `retryInitialDelay` | Time to wait before the first retry | `FFDuration` |
| `retryMaximumDelay` | Maximum time to wait between retries | `FFDuration` |
| `retryErrorStatusCodeRegex` | Regular expression to apply to the status codes of failed request to determine whether to retry | `string` |
| `maxIdleConns` | Maximum idle connections to leave in the connection pool | `int` |
| `maxConnsPerHost` | Maximum connections per host | `int` |
| `maxIdleConnsPerHost` | Maximum idle connections per host | `int` |
| `httpPassthroughHeadersEnabled` | Proxy request ID or other configured headers from an upstream microservice connection | `bool` |
| `headers` | Headers to add to the HTTP call | [`JSONObject`](../../simpletypes/index.md#jsonobject) |
| `tlsHandshakeTimeout` | Maximum time to wait for the TLS handshake to complete | `FFDuration` |

**CacheSettings**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable the cache | `bool` |
| `ttl` | Time to live of values in the cache before querying again | `FFDuration` |

**ResponseTemplateConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonataSatVb` | JSONata template to apply to the response that results in a JSON number in sat/vB | `string` |
| `jsonataBTCKvB` | JSONata template to apply to the response that results in a JSON number in BTC/KvB | `string` |

**RPCEndpointConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable RPC based fee estimation using the 'estimatesmartfee' method | `bool` |
| `confirmationTarget` | Confirmation target in blocks | `int` |
| `estimateMode` | Whether to return a more conservative estimate which also satisfies a longer history. Options CONSERVATIVE, ECONOMICAL, or UNSET | `string` |
| `cache` | Cache configuration for the RPC based fee estimation | [`CacheSettings`](./index.md#cachesettings) |

**CacheSettings**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable the cache | `bool` |
| `ttl` | Time to live of values in the cache before querying again | `FFDuration` |

**FeeRateAutoIncrementConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable auto-increment of the fee after the initial estimation | `bool` |
| `multiplier` | Multiplier must be > 1 | `float64` |
| `incrementPeriod` | The minimum time duration between increments, which occur when the stage next re-evaluates after stale monitoring triggers for this transaction | `FFDuration` |

**FeeRateMaxConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Enable a maximum configuration (must explicitly set to false to disable the safety limit) | `bool` |
| `satVb` | Maximum rate in satoshis per virtual byte (sat/vB). Mutually exclusive with btcKvB | `Number` |
| `btcKvB` | Maximum rate in Bitcoin per kilo-virtual byte (BTC/KvB). Mutually exclusive with satVb | `Number` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `calculateFeeRate` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `calculateFeeRate` | Input for the calculateFeeRate action | [`CalculateFeeRateInput`](./index.md#calculatefeerateinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**CalculateFeeRateInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `allowDecrease` | Unless this is set to true, the action will never produce a lower fee rate than the currentFeeRateSatVb | `bool` |
| `currentFeeRateSatVb` | The current fee rate in sat/vB, for decrease comparison - map to feeRateSatVb from the last time this action ran | `Number` |
| `currentFeeRateTime` | The time the fee rate was last updated, for auto-increment duration check - map to feeRateTime from the last time this action ran | [`FFTime`](../../simpletypes/index.md#fftime) |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `feeRateSatVb` | The calculated fee rate in Satoshis per Virtual Byte (sat/vB) | `Number` |
| `feeRateTime` | The time, only changed from the supplied input currentFeeRateTime if the fee has changed | [`FFTime`](../../simpletypes/index.md#fftime) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA210500` | `Invalid config profile` |
| `Retry` | `KA210600` | `Invalid currentFeeRate` |
| `Retry` | `KA210608` | `Fee estimation completed without any sources returning a value. Check configuration` |
| `Retry` | `KA210609` | `Fee estimation auto-increment is misconfigured in config profile or flow currentFeeRateTime set=false incrementPeriod=0s multiplier=1.000000` |
| `Retry` | `KA210606` | `<field> must not specify both satVb and btcKvB (satVb='<satVb>' btcKvB='<btcKvB>')` |
| `Retry` | `KA210605` | `<field> must be a positive decimal number if enabled satVb='<satVb>' btcKvB='<btcKvB>'` |
| `Retry` | `KA210616` | `Fee rate oracle URL is required when enabled` |
| `Retry` | `KA210603` | `Response template for fee rate oracle is invalid` |
| `Retry` | `KA210615` | `Must specify one of either jsonataSatVb or jsonataBTCKvB` |
| `Retry` | `KA210602` | `Error querying fee rate oracle '<url>' [500]` |
| `Retry` | `KA210604` | `Response template for fee rate oracle returned invalid positive decimal number result '<jsonataResult>'` |
| `Retry` | `KA210607` | `RPC call to 'estimatesmartfee' failed` |
