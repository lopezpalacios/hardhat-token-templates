---
title: "Steps"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/steps
scraped_at: 2026-07-23T16:09:21.590Z
---

# Steps

### EJS templating[​](./index.md#ejs-templating "Direct link to EJS templating")

[EJS](https://ejs.co/) allows you to template data dynamically using data from the context of the task. This can be used to format the data from the input object or the output of a previous step (via the context) into a format that is usable by other steps within your task.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#ejs-template).

<details>
<summary>Basic file name construction using templating</summary>

**Input object**

```
{    "name": "robots.png"}
```

### EJS template step[​](./index.md#ejs-template-step "Direct link to EJS template step")

```
steps:  - type: ejs_template    name: templating    options:      template: '{"filename": "<%= input.name %>"}'    dynamicOptions: {}
```

</details>

### JSONata templating[​](./index.md#jsonata-templating "Direct link to JSONata templating")

[JSONata](https://jsonata.org/) is a query and transformation language for JSON that can be used in a similar way to EJS to create objects and data from the context of the task. This can be used to format the data from the input object or the output of a previous step (via the context) into a format that is usable by other steps within your task.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#jsonata-template).

<details>
<summary>JSONata conditional logic example</summary>

**Input object**

```
{    "Hello": "World!"}
```

**JSONata step**

```
steps:  - type: jsonata_template    name: jsonata    options: {}    dynamicOptions:      template: 'input.Hello = "World!" ? true : false '
```

</details>

<details>
<summary>Selecting specific fields from a response</summary>

**Input object**

```
{    "data": {        "data": null,        "hash": "0xb6d5b8498028c2b7794b4e8494ed83892b88c13ebf8e2b69b541ac8fbfa09a33",        "r": "0x098216b32ad2ed764aec02401acfae22e46a58fd4987d61bbdef62b33e470c15",        "s": "0x6c436ef7a13c517986695f4621672b1df83f9748cfb6e1f4f6d6984c8b779725",        "signatureRSV": "0x098216b32ad2ed764aec02401acfae22e46a58fd4987d61bbdef62b33e470c156c436ef7a13c517986695f4621672b1df83f9748cfb6e1f4f6d6984c8b7797251b",        "v": "0x1b"    }}
```

**JSONata step**

```
steps:  - type: jsonata_template    name: asdfasd    options: {}    dynamicOptions:      template: '{"hash": "input.data.hash"}'
```

</details>

### JavaScript[​](./index.md#javascript "Direct link to JavaScript")

Pure JavaScript provided through the function operation can be invoked as a step and used to manipulate data from the context of the task. Currently dependencies through `import`/`require` are not supported, and the supplied JavaScript must return a value which is used as the output from the step.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#javascript).

<details>
<summary>Basic templating</summary>

**Input object**

```
{    "message": "Hello, World!"}
```

**JavaScript step**

```
steps:  - type: javascript    name: helloworld    options:      function: return {"input":"input.message"}    dynamicOptions: {}
```

</details>

### Convert image[​](./index.md#convert-image "Direct link to Convert image")

The convert image step uses the [sharp](https://github.com/lovell/sharp) image processing library to manipulate images provided to it through the input parameter. Once the step has been invoked, the output of this step is the converted image.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#convert-image).

<details>
<summary>Image resizing</summary>

For this example, it is assumed you have stored the image in your FireFly namespace using the data API.

```
steps:  - type: firefly_data_fetch    name: fetchimage    options:      id: # ID of the image you have uploaded to FireFly      namespace: # Your FireFly namespace    dynamicOptions: {}    jsonEncoding: base64  - type: convert_image    name: imageConvert    jsonEncoding: base64    options:      inputJSONEncoding: base64      outputFormat: png      outputWidth: 128      outputHeight: 128    dynamicOptions:      input: steps.fetchimage.data
```

</details>

### HTTP requests[​](./index.md#http-requests "Direct link to HTTP requests")

Plain HTTP requests can be made from tasks, all of the options for these requests are passed through the task. The data from the output of the step is stored into the context. Optionally, retry configuration can be set up, and failure status codes can be ignored.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#http-request).

<details>
<summary>External request for JSON payload</summary>

**Input object**

```
{    "url": "https://pastebin.com/raw/uyfnmCX2"}
```

**HTTP request step**

```
steps:  - type: http_request    name: httprequest    options:      method: GET    dynamicOptions:      url: input.url
```

</details>

<details>
<summary>Failing request with allowed failure codes</summary>

**Input object**

```
{    "url": "https://httpbin.org/status/500"}
```

**HTTP request step**

```
steps:  - type: http_request    name: httprequest    options:      method: GET      allowFailStatus: true      bodyJSONEncoding: utf8    dynamicOptions:      url: input.url    jsonEncoding: utf8
```

</details>

<details>
<summary>Failing request with retry configuration</summary>

At this time retry configuration must be supplied through the code view, and is not properly supported via the form editor. Below is an example of the structure of the retry configuration for the HTTP invoke step.

**Input object**

```
{    "url": "https://httpbin.org/status/500"}
```

**HTTP request step**

```
steps:  - type: http_request    name: httprequest    options:      method: GET      allowFailStatus: false      bodyJSONEncoding: utf8      retry:        enabled: true        maxRetries: 2        initialDelayMS: 1000        excludedStatus:        - 501        - 502        factor: 1    dynamicOptions:      url: input.url    jsonEncoding: utf8
```

</details>

<details>
<summary>Supplying TLS certs to the HTTP Request Step</summary>

It is possible to supply your own TLS certificates to the HTTP Request step. This can be useful for example if you are connecting to a server which uses a custom Certificate Authority or if you would like to use self-signed certificates in an air-gapped environment.

To supply TLS certs to the HTTP request step you must associate the HTTP request step with a [variable set](../variables/index.md). This variable set must be of type `secret`.

In the `options.tlsConfigPath` field of the HTTP request step (TLS config path in the UI editor) specify a json path to a json object in the referenced variable with the following structure:

```
"tls": {  "ca":  "<base64encodedCACertInPEMFormat>",  "cert": "<base64encodedCertInPEMFormat>",  "key": "<base64encodedKeyinPEMFormat>"}
```

Each of the values in this object should a PEM certificate encoded in base64 format. For example if you have .pem files on the file system you could produce the base64 encoded string by running a command such as:

```
cat myCA.pem | base64
```

Note that you are not required to supply all 3 certificates. If your server does not require mutual TLS (mTLS) then you only need to supply the certificate authority (CA) cert.

If your server requires mTLS but you do not want to validate the servers certificate then you can specify only the certificate (cert) and key fields.

</details>

### FireFly request[​](./index.md#firefly-request "Direct link to FireFly request")

Using the FireFly request step, make requests directly to your FireFly namespace to perform actions such as invoking contracts. See the FireFly documentation for the full suite of APIs that can be invoked [here](https://hyperledger.github.io/firefly/latest/swagger/).

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#firefly-request).

<details>
<summary>Contract invocation</summary>

**Deployed smart contract**

```
// SPDX-License-Identifier: MITpragma solidity ^0.8.9;import "@openzeppelin/contracts/token/ERC20/ERC20.sol";import "@openzeppelin/contracts/access/Ownable.sol";contract Token is ERC20, Ownable {    constructor() ERC20("Token", "TKN") {}    function mint(address to, uint256 amount) public onlyOwner {        _mint(to, amount);    }}
```

**Fetch step**

```
steps:  - type: firefly_request    name: transfer    options:      namespace: # Your FireFly namespace      body:        input:          amount: 10          to: # Your Key Address 1        key: # Your Key Address 2      method: POST      path: apis/payment-tokens/invoke/transfer    dynamicOptions: {}
```

</details>

<details>
<summary>Failing request with retry configuration</summary>

As with the HTTP request, you can optionally supply a retry configuration to the FireFly request, doing so requires a retry configuration like below to be appended to the options of your request in the code view. Using the example above for a contract invocation:

**Retry configuration for FireFly requests**

```
steps:  - type: firefly_request    name: transfer    options:      namespace: # Your FireFly namespace      retry:        enabled: true        maxRetries: 2        initialDelayMS: 1000        excludedStatus:        - 501        - 502        factor: 1      body:        input:          amount: 10          to: # Your Key Address 1        key: # Your Key Address 2      method: POST      path: apis/payment-tokens/invoke/transfer    dynamicOptions: {}
```

</details>

### Firefly data fetch[​](./index.md#firefly-data-fetch "Direct link to Firefly data fetch")

Use the FireFly data fetch step to query the data API from FireFly, retrieving data from FireFly in to the context of the task. The full documentation for FireFly, including the data API can be viewed [here](https://hyperledger.github.io/firefly/latest/swagger/). Samples provided here assume you have uploaded the provided data to FireFly ahead of time.

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#firefly-data-fetch).

<details>
<summary>JSON payload fetch from FireFly</summary>

**FireFly data object**

Saved as `object.json`

```
{    "hello": "world"}
```

**Input object**

```
{    "filename": "object.json"}
```

**Fetch step**

```
steps:  - type: firefly_data_fetch    name: fetch    options:      namespace: firefly      path: input.filename    dynamicOptions: {}
```

</details>

<details>
<summary>Image fetch from FireFly</summary>

**FireFly data object**

Obtain an image from [RoboHash](https://robohash.org/) and upload this to your FireFly namespace using the data API as `robot.png`.

**Input object**

```
{    "filename": "robot.png"}
```

**Fetch step**

```
steps:  - type: firefly_data_fetch    name: fetch    options:      namespace: firefly      path: robot.png    dynamicOptions: {}    jsonEncoding: base64
```

</details>

### EIP-712 sign[​](./index.md#eip-712-sign "Direct link to EIP-712 sign")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#eip-712-sign).

EIP-712 signing [defined here](https://eips.ethereum.org/EIPS/eip-712) is a standard for the hashing and signing of structured typed data. The EIP-712 sign step in the asset manager allows for arbitrary data to be provided with signing keys and will produce a signing output which can then be used in further operations.

### EIP-712 recover[​](./index.md#eip-712-recover "Direct link to EIP-712 recover")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#eip-712-recover).

Allows off-chain signature verification, by recovering the address that generated an EIP-712 signature. By providing the same type information, and message, along with the R,S,V packed encoding signature (65 hex encoded bytes), the original address that performed the signature is recovered into the output data of the step for comparison with the expected message signer.

### Invoke policy[​](./index.md#invoke-policy "Direct link to Invoke policy")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#invoke-policy).

Policies crested within Asset Manager can be invoked from tasks using this step. These samples assume that the provided policies are created in the service before the step is attempted. For more information on policies see [our documentation on policies](../policies/index.md).

<details>
<summary>Simple policy decision</summary>

**Policy**

```
package sampleimport future.keywords.ifdefault approved := falseapproved if input.user == "admin"
```

**Input object**

```
{    "name": "not-admin"}
```

**Policy invoke step**

```
steps:  - type: invoke_policy    name: policy    options:      name: # Your policy ID (selecting this through the form UI will automatically populate with the ID)      version: # Your policy version ID (if you select this through the form UI will automatically populate with the version ID)    dynamicOptions:      input: input
```

</details>

### Query data model[​](./index.md#query-data-model "Direct link to Query data model")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#query-data-model).

Data models defined in the asset manager can be queried using the query data model step. No specific field within the step is required, and each field supports rich querying using the same querying language as defined [here](../../query/index.md).

### Update data model[​](./index.md#update-data-model "Direct link to Update data model")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#update-data-model).

Data models defined in the asset manager can be updated using the update data model step. No specific field within the step is required, and each field supports rich querying using the same querying language as defined [here](../../query/index.md). Updated fields are merged into the existing data model.

### Create task invocation[​](./index.md#create-task-invocation "Direct link to Create task invocation")

For full reference documentation, click [here](../../reference/automation/steptypes/index.md#create-task-invocation).

Within a task you can optionally invoke another task to complete and produce some output which is then fed back to the parent task. Tasks invoked in this manner have specifics about the way in which they are invoked.

The **activity** of a task invoked through this step determines the order in which the task is invoked in the scope of other tasks being invoked within the system. Task invocations under the same activity will be invoked sequentially, and tasks invoked in seperate activities will be invoked in parallel. Tasks that have the same activity will block until the task being invoked has completed.

When invoking another task, the name of the task and optionally a version of the task should be supplied. If a version is not provided, by default the **current version** of the task will be invoked.

### ABI encoding[​](./index.md#abi-encoding "Direct link to ABI encoding")

Use this step to encode data into [ABI format](https://docs.soliditylang.org/en/develop/abi-spec.html) which can then be used for on-chain operations. With this step type, both function and parameter style encoding can be used to encode data.

The output of this step is hex encoded bytes in string format.

<details>
<summary>Function encoding</summary>

**ABI encoding step**

```
steps:  - type: abi_encode    name: encode    options:      abiEncodingType: function      abi:        - inputs:            - name: recipient              internalType: address              type: address            - name: amount              internalType: uint256              type: uint256          name: helloworld          outputs:            - internalType: bool              type: bool          stateMutability: nonpayable          type: function      values:        - "0x4a0d852ebb58fc88cb260bb270ae240f72edc45b"        - "100"      functionToInvoke: helloworld    dynamicOptions: {}
```

</details>

<details>
<summary>Parameter encoding</summary>

**ABI encoding step**

```
steps:  - type: abi_encode    name: encode    options:      abiEncodingType: parameter      abi:        - name: spender          type: address        - name: amount          type: uint256      values:        - "0x4a0d852ebb58fc88cb260bb270ae240f72edc45b"        - "100"
```

</details>

### ABI decoding[​](./index.md#abi-decoding "Direct link to ABI decoding")

Use this step to decode data used in on-chain operations. This step type supports decoding function-encoded values (into the values and name of the function that was invoked), and parameter-encode values (into the parameter supplied on invocation).

The output of this step is an array containing the decoded data.

<details>
<summary>Function decoding</summary>

**ABI decoding step**

Decodes the input bytes and finds the parameters provided to the specific function call.

```
steps:  - type: abi_decode    name: decode    options:      abi:        - inputs:            - name: recipient              internalType: address              type: address            - name: amount              internalType: uint256              type: uint256          name: helloworld          outputs:            - internalType: bool              type: bool          stateMutability: nonpayable          type: function      functionToInvoke: helloworld      abiEncodingType: function    dynamicOptions:      bytes: input.bytesexampleInput: >-  {      "bytes": "0xd6e8e60a0000000000000000000000004a0d852ebb58fc88cb260bb270ae240f72edc45b0000000000000000000000000000000000000000000000000000000000000064"  }
```

</details>

<details>
<summary>Parameter decoding</summary>

**ABI decoding step**

Decodes the input bytes and finds the parameters provided.

```
steps:  - type: abi_decode    name: decode    options:      abi:        - name: spender          type: address        - name: amount          type: uint256      abiEncodingType: parameter    dynamicOptions:      bytes: input.bytesexampleInput: >-  {      "bytes": "0x0000000000000000000000004a0d852ebb58fc88cb260bb270ae240f72edc45b0000000000000000000000000000000000000000000000000000000000000064"  }
```

</details>
