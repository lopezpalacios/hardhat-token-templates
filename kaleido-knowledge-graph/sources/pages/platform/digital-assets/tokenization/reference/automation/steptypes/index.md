---
title: "Step types reference documentation"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/steptypes
scraped_at: 2026-07-23T16:09:22.547Z
---

# Step types reference documentation

## EJS template[​](./index.md#ejs-template "Direct link to EJS template")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `template` | The EJS template to invoke. | `string` | `true` |

## JSONata template[​](./index.md#jsonata-template "Direct link to JSONata template")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `template` | The JSONata template to invoke. | `string` | `true` |

## JavaScript[​](./index.md#javascript "Direct link to JavaScript")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `function` | A JavaScript function body to invoke - will be invoked in an "async" context, and the caller will "await". | `string` | `true` |

## Convert image[​](./index.md#convert-image "Direct link to Convert image")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `input` | The input payload - normally mapped via optionsTemplate from the output of a previous step, such as a firefly_data_fetch. | `object` | `true` |
| `inputJSONEncoding` | How to convert the input parameter into bytes for image conversion. | `string` | `false` |
| `inputFormat` | The input format for the data, such as "png", "jpg" or "gif". | `string` | `false` |
| `outputFormat` | The output format for the data, such as "png", "jpg" or "gif". | `string` | `true` |
| `outputWidth` | The output width in pixels. | `object` | `false` |
| `outputHeight` | The output height in pixels. | `object` | `false` |
| `inputOptions` | Any additional input options supported by the Sharp image processing library. | `object` | `false` |
| `outputOptions` | Any additional output options supported by the Sharp image processing library. | `object` | `false` |
| `resizeOptions` | Any additional resize options supported by the Sharp image processing library. | `object` | `false` |

## HTTP request[​](./index.md#http-request "Direct link to HTTP request")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `url` | The URL for the request. | `string` | `true` |
| `method` | The HTTP method for the request (default=POST). | `string` | `false` |
| `headers` | A fixed set of additional HTTP headers to pass on the request. | `object` | `false` |
| `query` | A map of query parameters. Keys must be strings. Values can be strings or string arrays. If specified, will be additive to any query parameters in URL. | `object` | `false` |
| `bodyJSONEncoding` | How to convert the body parameter into bytes in the HTTP request. | `string` | `false` |
| `body` | The body of the request to send, parsed according to bodyJSONEncoding. | `object` | `false` |
| `multipartBody` | Provide an array of form fields for "multipart/form-data" encoding. Overrides any body specified | `array` | `false` |
| `retry` | Retry configuration. | `object` | `false` |
| `allowFailStatus` | When true, a non-2xx status code will not fail the flow, and instead continue with the response details. | `boolean` | `false` |
| `tlsConfigPath` | Path to TLS config object within the variables passed to the task (e.g., "tls" or "config.tls"). The variables must come from a secret variable set and contain base64-encoded PEM certificates. | `string` | `false` |

## FireFly request[​](./index.md#firefly-request "Direct link to FireFly request")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `namespace` | The name of the FireFly service | `string` | `true` |
| `method` | The HTTP method for the request (default=POST). | `string` | `false` |
| `path` | The relative API path for the request underneath the FireFly service. Leading / is optional - example "data/c727b69f-2319-4235-b578-ec4130d69565/publish" | `string` | `true` |
| `headers` | A fixed set of additional HTTP headers to pass on the request. | `object` | `false` |
| `query` | A map of query parameters. Keys must be strings. Values can be strings or string arrays. If specified, will be additive to any query parameters in URL. | `object` | `false` |
| `bodyJSONEncoding` | How to convert the body parameter into bytes in the HTTP request. | `string` | `false` |
| `body` | The body of the request to send, parsed according to bodyJSONEncoding. | `object` | `false` |
| `multipartBody` | Provide an array of form fields for "multipart/form-data" encoding. Overrides any body specified | `array` | `false` |
| `retry` | Retry configuration. | `object` | `false` |
| `allowFailStatus` | When true, a non-2xx status code will not fail the flow, and instead continue with the response details. | `boolean` | `false` |

## FireFly data fetch[​](./index.md#firefly-data-fetch "Direct link to FireFly data fetch")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `namespace` | The FireFly service name to query. | `string` | `true` |
| `path` | Use to search for data in the FireFly service with a matching blob.name. The first matching file is chosen, unless randomSelect is specified. | `string` | `false` |
| `hash` | The hash of an individual data element to query. If ID is also specified, then both the ID and hash must match. | `string` | `false` |
| `id` | An exact UUID of an individual data element to query. If hash is also specified, then both the ID and hash must match. | `string` | `false` |
| `randomSelect` | The path is treated as a prefix to search under for files in the FireFly data store, and a matching one will be picked at random. You are recommended to include a trailing '/' in your pathRef. | `boolean` | `false` |
| `retry` | Retry configuration. | `object` | `false` |

## Service request[​](./index.md#service-request "Direct link to Service request")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `service` | The name or ID of the service | `string` | `true` |
| `method` | The HTTP method for the request (default=POST). | `string` | `false` |
| `endpoint` | The endpoint on the service to use. Most commonly the REST endpoint is used. | `string` | `true` |
| `path` | The relative API path for the request underneath the service. Leading / is optional - example "api/v1/transactions" | `string` | `true` |
| `headers` | A fixed set of additional HTTP headers to pass on the request. | `object` | `false` |
| `query` | A map of query parameters. Keys must be strings. Values can be strings or string arrays. If specified, will be additive to any query parameters in URL. | `object` | `false` |
| `bodyJSONEncoding` | How to convert the body parameter into bytes in the HTTP request. | `string` | `false` |
| `body` | The body of the request to send, parsed according to bodyJSONEncoding. | `object` | `false` |
| `multipartBody` | Provide an array of form fields for "multipart/form-data" encoding. Overrides any body specified | `array` | `false` |
| `retry` | Retry configuration. | `object` | `false` |
| `allowFailStatus` | When true, a non-2xx status code will not fail the flow, and instead continue with the response details. | `boolean` | `false` |

## Workflow engine request[​](./index.md#workflow-engine-request "Direct link to Workflow engine request")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `method` | The HTTP method for the request (default=POST). | `string` | `false` |
| `path` | API path for the Workflow Engine request, such as /api/v1/transactions | `string` | `true` |
| `headers` | A fixed set of additional HTTP headers to pass on the request. | `object` | `false` |
| `query` | A map of query parameters. Keys must be strings. Values can be strings or string arrays. If specified, will be additive to any query parameters in URL. | `object` | `false` |
| `bodyJSONEncoding` | How to convert the body parameter into bytes in the HTTP request. | `string` | `false` |
| `body` | The body of the request to send, parsed according to bodyJSONEncoding. | `object` | `false` |
| `multipartBody` | Provide an array of form fields for "multipart/form-data" encoding. Overrides any body specified | `array` | `false` |
| `retry` | Retry configuration. | `object` | `false` |
| `allowFailStatus` | When true, a non-2xx status code will not fail the flow, and instead continue with the response details. | `boolean` | `false` |

## EIP-712 sign[​](./index.md#eip-712-sign "Direct link to EIP-712 sign")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `types` | Map of types, per TypedData in the EIP-712 spec. Must include "EIP712Domain", the primaryType and any nested types. | `object` | `true` |
| `primaryType` | The primary type from the to use when hashing the message. Can be "EIP712Domain", in which case the message is optional. | `string` | `true` |
| `domain` | The properties for the domain - must match the "EIP712Domain" type definition. | `object` | `true` |
| `message` | The properties of messages - must match the definition of the primary type. Required unless the primary type is "EIP712Domain". | `object` | `true` |
| `address` | The address to use for signing. | `string` | `true` |

## EIP-712 hash[​](./index.md#eip-712-hash "Direct link to EIP-712 hash")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `types` | Map of types, per TypedData in the EIP-712 spec. Must include "EIP712Domain", the primaryType and any nested types. | `object` | `true` |
| `primaryType` | The primary type from the to use when hashing the message. Can be "EIP712Domain", in which case the message is optional. | `string` | `true` |
| `domain` | The properties for the domain - must match the "EIP712Domain" type definition. | `object` | `true` |
| `message` | The properties of messages - must match the definition of the primary type. Required unless the primary type is "EIP712Domain". | `object` | `true` |

## EIP-712 recover[​](./index.md#eip-712-recover "Direct link to EIP-712 recover")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `types` | Map of types, per TypedData in the EIP-712 spec. Must include "EIP712Domain", the primaryType and any nested types. | `object` | `true` |
| `primaryType` | The primary type from the to use when hashing the message. Can be "EIP712Domain", in which case the message is optional. | `string` | `true` |
| `domain` | The properties for the domain - must match the "EIP712Domain" type definition. | `object` | `true` |
| `message` | The properties of messages - must match the definition of the primary type. Required unless the primary type is "EIP712Domain". | `object` | `true` |
| `signatureRSV` | The signature in R,S,V compact encoded format (65 hex bytes). | `string` | `true` |

## Invoke policy[​](./index.md#invoke-policy "Direct link to Invoke policy")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `name` | The name (or ID) of the policy to invoke. | `string` | `true` |
| `version` | The version to invoke, if other than the currently active version. | `string` | `false` |
| `input` | The input to the policy invocation. | `object` | `true` |

## Query data model[​](./index.md#query-data-model "Direct link to Query data model")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `activities` | Query to run for activities | `object` | `false` |
| `addresses` | Query to run for addresses | `object` | `false` |
| `assets` | Query to run for assets | `object` | `false` |
| `balances` | Query to run for balances | `object` | `false` |
| `collections` | Query to run for collections | `object` | `false` |
| `data` | Query to run for data | `object` | `false` |
| `events` | Query to run for events | `object` | `false` |
| `fragments` | Query to run for fragments | `object` | `false` |
| `nfts` | Query to run for nfts | `object` | `false` |
| `pools` | Query to run for pools | `object` | `false` |
| `transfers` | Query to run for transfers | `object` | `false` |

## Update data model[​](./index.md#update-data-model "Direct link to Update data model")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `activities` | Array of activities to create or update | `object` | `false` |
| `addresses` | Array of addresses to create or update | `object` | `false` |
| `assets` | Array of assets to create or update | `object` | `false` |
| `collections` | Array of collections to create or update | `object` | `false` |
| `data` | Array of data to create or update | `object` | `false` |
| `events` | Array of events to create or update | `object` | `false` |
| `fragments` | Array of fragments to create or update | `object` | `false` |
| `nfts` | Array of nfts to create or update | `object` | `false` |
| `pools` | Array of pools to create or update | `object` | `false` |
| `transfers` | Array of transfers to create or update | `object` | `false` |

## Create task invocation[​](./index.md#create-task-invocation "Direct link to Create task invocation")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `activity` | Ordered tasks on the same activity will be executed in order. Incomplete tasks block other tasks on the same activity | `string` | `true` |
| `idempotencyKey` | Uniquely identifies the task in the system to prevent duplication. If a task with the given idempotency key already exists, then the step will complete with success | `string` | `true` |
| `taskName` | The name of the task to invoke | `string` | `true` |
| `taskVersion` | Optionally select a version of the task to execute, rather than the current version | `string` | `false` |
| `input` | The input data to pass to the task | `object` | `true` |

## ABI Encode[​](./index.md#abi-encode "Direct link to ABI Encode")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `abi` | JSON ABI to be used to encode values against, can either be an array of function ABI definitions (for function encoding), or a list of parameters (for parameter encoding). | `object` | `false` |
| `abiEncodingType` | Defines the type of encoding that should be done against the input ABI and values. | `string` | `false` |
| `functionToInvoke` | Optionally, the name of the function in the ABI to invoke if function encoding is required. | `string` | `false` |
| `values` | An array of values that should match the order of the parameters in the function that is going to be invoked. | `object` | `false` |

## ABI Decode[​](./index.md#abi-decode "Direct link to ABI Decode")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `abi` | JSON ABI to be used to encode values against, can either be an array of function ABI definitions (for function encoding), or a list of parameters (for parameter encoding). | `object` | `false` |
| `abiEncodingType` | Defines the type of encoding that exists in the bytes to be decoded. | `string` | `false` |
| `functionToInvoke` | Optionally, the name of the function if encoding type of function is required. A function of the name must be defined in the ABI. | `string` | `false` |
| `bytes` | Hex encoded byes to be decoded as ABI. | `string` | `false` |

## Retry configuration[​](./index.md#retry-configuration "Direct link to Retry configuration")

| Field Name | Description | Type | Required |
| --- | --- | --- | --- |
| `enabled` | Whether retry is enabled. | `boolean` | `false` |
| `excludedStatus` | Status codes to exclude from retry. | `array` | `false` |
| `initialDelayMS` | Initial delay in milliseconds. | `number` | `false` |
| `maxRetries` | Maximum number of retries after an initial failure. | `number` | `false` |
| `factor` | Factor to increase delay between retries. | `number` | `false` |
