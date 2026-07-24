---
title: "buildSignPayload"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_build_sign_payload
scraped_at: 2026-07-23T15:55:18.734Z
---

# buildSignPayload

This action assembles the Ethereum transaction payload for signing.

The assembled payload is encoded according to the Ethereum transaction encoding rules, supporting the different generations of transaction serialization that have evolved over time for Ethereum (Legacy, EIP-155 and EIP-1559).

This process includes Recursive-length prefix (RLP) encoding a set of fields covering all parts of the transaction that require signing, and hashing the result.

Handler: `evm`

Action: `buildSignPayload`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `format` | Transaction serialization format: auto (derive from gas price fields) or original (pre-EIP-155 legacy without chain ID in the signed payload). | `BuildTransactionFormat` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `buildSignPayload` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `buildSignPayload` | Input for the buildSignPayload action. | [`BuildSignPayloadInput`](./index.md#buildsignpayloadinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**BuildSignPayloadInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `from` | The from address (not encoded into the transaction directly, but used on this structure on input) | `uint8[]` |
| `nonce` | Number used once (nonce) that specifies the sequence of this transaction in all transactions sent to the chain from this signing address | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | The price per unit offered for the gas used when executing this transaction, if submitting to a chain that requires gas fees (in wei of the native chain token) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The amount provided to the miner of the block per unit of gas, in addition to the base fee (which is burned when the block is mined) | [`HexInteger`](./index.md#hexinteger) |
| `maxFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The total amount you are willing to pay per unit of gas used by your contract, which is the total of the baseFeePerGas (determined by the chain at execution time) and the maxPriorityFeePerGas | [`HexInteger`](./index.md#hexinteger) |
| `gas` | The gas limit for execution of your transaction. Must be provided regardless of whether you paying a fee for the gas | [`HexInteger`](./index.md#hexinteger) |
| `to` | The target address of the transaction. Omitted for contract deployments | `Address0xHex` |
| `value` | An optional amount of native token to transfer along with the transaction (in wei) | [`HexInteger`](./index.md#hexinteger) |
| `data` | The encoded and signed transaction payload | `uint8[]` |

**HexInteger**

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `payload` | Keccak-256 hash of the unsigned serialized transaction payload, used as the digest for signing. | `uint8[]` |
| `txType` | Type of the transaction payload: original, eip155, or eip1559. |  |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA160132` | `Invalid transaction` |
| `Retry` | `KA160107` | `Unsupported EVM transaction type '<txnType>'` |
| `Retry` | `KA160151` | `Input contains a combination of EIP-1559 and legacy gas price fields` |
| `Retry` | `KA160127` | `Missing gas price for building transaction payload` |
| `Retry` | `KA160148` | `Transaction format '<format>' does not allow gas fields: <gasFields>` |
| `Retry` | `KA160149` | `Transaction format '<format>' requires gas fields: <gasFields>` |
| `Retry` | `KA160150` | `Unsupported build transaction format '<format>'` |
| `Retry` | `KA160133` | `Failed to obtain the chain ID` |
