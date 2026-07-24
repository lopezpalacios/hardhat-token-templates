---
title: "Policies"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/policies
scraped_at: 2026-07-23T15:53:48.671Z
---

# Policies

Policies allow execution of deterministic, version controlled, off-chain logic - complementing consensus-agreed Smart Contracts on-chain.

Policies are not intended to replace your application code, rather to model discrete parts of it that have some/all of these characteristics:

- Need to be deterministic in their execution
- Need to be versioned, and easy to agree on a specific version
- Need to be modular and composable

## Use cases[​](./index.md#use-cases "Direct link to Use cases")

The following are example use cases:

- Evaluating a transaction for straight-through processing, after receiving an event from a blockchain
- Checking to determine if a party is allowed to sign/submit a given transaction, based on the asset and values involved
- Evaluating a condition such as KYC policy or other off-chain check based on data received from core systems
- Executing an agreed "notary function" as part of a decentralized system, before signing an EIP-712 attestation to the data

## Programming model[​](./index.md#programming-model "Direct link to Programming model")

Functional logic. JSON-in, JSON-out.

The output from the policy is a set of evaluated decisions and computed values. Usually policies are encoded to include a yes/no decision, combined with a set of data upon which that decision was based.

> Note that use of the policy engine is completely optional in the Asset Manager. You can choose to perform all processing in traditional imperative programming languages like Java, Typescript, Go and .NET if the version control and other characteristics of a specialist policy language are not required in your use case.

## Programming language[​](./index.md#programming-language "Direct link to Programming language")

Policies are programmed in the [Rego language](../../../../kaleido-platform/key-concepts/policy-authoring/index.md).

Rego is part of the [Open Policy Agent (OPA) framework](https://www.openpolicyagent.org/).

To experiment with Rego, visit the [Rego playground](https://play.openpolicyagent.org/).

## Extensions to Rego[​](./index.md#extensions-to-rego "Direct link to Extensions to Rego")

The following functions are provided as extensions to the core Rego language, to simplify use in Web3 scenarios - particularly with EVM/token functions that use 256 bit integers combined with a `decimals` setting that defines how many of the digits in those integer numbers should be used for decimal places.

### Big integers[​](./index.md#big-integers "Direct link to Big integers")

Rego has a simple type system. Scalar values can be strings, numbers, booleans, or null.

Numbers are floating point numbers, and only the precision available from JSON numbers can be assumed.

So all of the `_big` functions described below work using strings as the inputs/outputs.

On input into the function, these strings can be:

- **Decimal integers** such `1000`, `-12345`, `12300000000000000000`
- **Hex strings** with an `0x` prefix such as `0x3e8`, `-0x3039`, `0xAAB260D4F14E0000`

On output the values will always be decimal integers.

### Working with integers with embedded decimals (fixed-point numbers)[​](./index.md#working-with-integers-with-embedded-decimals-fixed-point-numbers "Direct link to Working with integers with embedded decimals (fixed-point numbers)")

EVM based blockchain smart contracts do not use floating point math, rather all mathematics is performed with large integers (256bit) and where fractional value needs to be represented, some of the digits in these numbers are designated as decimal places.

It is common to see tokens expressed with 18 decimals, such that `1 token` is expressed as `1000000000000000000`. Then `1.23` tokens would be expressed in fixed-point math as `1230000000000000000`.

Then all mathematical functions operate on these integers, rather than using floating point.

> This practice is commonly referred to as using *fixed-point numbers*, as part of *fixed-point arithmetic*.

The functions below allow the same approach to be used in Rego, avoiding problems with rounding when a combination of on-chain and off-chain logic are used.

### Function `add_big(a, b)`[​](./index.md#function-add_biga-b "Direct link to function-add_biga-b")

Add two large integers.

`result = a + b`

### Function `sub_big(a, b)`[​](./index.md#function-sub_biga-b "Direct link to function-sub_biga-b")

Subtract one large integer from another.

`results = a - b`

### Function `mul_big(a, b)`[​](./index.md#function-mul_biga-b "Direct link to function-mul_biga-b")

Multiply two large integers

`result = a * b`

### Function `div_big(a, b)`[​](./index.md#function-div_biga-b "Direct link to function-div_biga-b")

Divide one large integer by another.

`results = a / b`

### Function `mod_big(a, b)`[​](./index.md#function-mod_biga-b "Direct link to function-mod_biga-b")

Find the remainder (modulus) of a division of one large integer by another.

`results = a % b`

> Note that the rules followed for negative values are the "remainder" rules (or T-Division - round towards zero), rather than "euclidean division" rules. e.g. `mod_big("-21", "4") = -1`

### Function `cmp_big(a, b)`[​](./index.md#function-cmp_biga-b "Direct link to function-cmp_biga-b")

Compares two large integers.

- `-1 if a <  b`
- `  0 if a == b `
- `+1 if a >  b`

> The output of this function is of type `number` (not a large integer `string`)

### Function `format_decimal_big(a, input_decimals, output_decimals)`[​](./index.md#function-format_decimal_biga-input_decimals-output_decimals "Direct link to function-format_decimal_biga-input_decimals-output_decimals")

This function allows conversion of a result of some amount of fixed-point mathematics, into a readable decimal string with a specified number of decimal places.

`format_decimal_big("1230000000000000000", 18, 2) = "1.23"`

Rounding is performed by this function as the number of decimal places is reduced:

`format_decimal_big("1990000000000000000", 18, 2) = "1.99"` `format_decimal_big("1990000000000000000", 18, 1) = "2.0"`

### Function `parse_decimal_big(a, output_decimals)`[​](./index.md#function-parse_decimal_biga-output_decimals "Direct link to function-parse_decimal_biga-output_decimals")

This function allows constants and other simple decimal inputs to be converted into fixed-point numbers.

`parse_decimal_big("1.99", 18) = "1990000000000000000"`

> This function does **not** do rounding if the number of fixed-point decimal places is less than the number of decimal places in the input string. Simple truncation occurs instead of the decimal places that are discarded from the input.

## Connecting policies to tasks[​](./index.md#connecting-policies-to-tasks "Direct link to Connecting policies to tasks")

Policies can be invoked directly over API, or they can invoked as a `step` in a [Task](../tasks/index.md).

When policies are invoked, the returned values in the `data` field are the outputs of the invocation of the policy. In the `info` field, the hash of the source, the name, and the version of the policy are also included. Given the hash of the policy source, it's possible to then prove the version of the policy that made a decision if required.

## Managing policies and API reference[​](./index.md#managing-policies-and-api-reference "Direct link to Managing policies and API reference")

Policies and policy versions are stored, versioned and invoked via the Asset Manager service.

For reference documentation see `policy-spec` under digital-assets reference.
