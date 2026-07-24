---
title: "Wallets"
source: https://docs.kaleido.io/platform/digital-assets/custody/wallets
scraped_at: 2026-07-23T16:09:18.807Z
---

# Wallets

The Kaleido wallet provides a curated API and user experience for managing digital assets.

![Kaleido wallet](../../../../../assets/docs.kaleido.io/platform/assets/images/wallet-service-fb3a00e4bc5f7523e83781f4b0f8889f.png)

### Digital Assets across many ecosystems[​](./index.md#digital-assets-across-many-ecosystems "Direct link to Digital Assets across many ecosystems")

The wallet sits alongside the indexing, data model and orchestration middleware capabilities of the Kaleido platform.

It allows smart contracts as diverse as EVM ERC-20 smart contracts, and Solana SPL tokens, to be modeled in a uniform way alongside completely differently functioning tokens, such as the native tokens of blockchains of ETH and Bitcoin.

More bespoke ecosystems can also be mapped into the wallet using the full Kaleido Custody stack. For example smart contracts built in the Digital Asset Modeling Language (DAML), or completely custom smart contracts modelling assets in EVM or other languages.

Because each of these forms of digital asset behave in a different way, the wallet has system configuration to integrate backend wallet signing technologies, and asset implementations, into a single consistent API resource model and UX.

### Resource model[​](./index.md#resource-model "Direct link to Resource model")

![Kaleido wallet](../../../../../assets/docs.kaleido.io/platform/assets/images/wallets_resource_model-ab8153f8e77a210f98bd799d12a86cd1.png)

The API and user experience of the wallet splits out several important resources, as described below.

#### Assets[​](./index.md#assets "Direct link to Assets")

[Link to reference](../reference/asset/index.md)

Each `asset` is a store of digital value on a particular blockchain / DLT, usually implemented as a smart contract, or natively by the core function of the blockchain itself.

> Note that some well known digital assets / stable coins exist in many blockchain ecosystems, and each of these "wrapped" versions of the coin should be modeled as a separate asset in the wallet service.

An asset has the following important properties:

- `name` - how the asset will be named for the end business user interacting with it
- `symbol` - the short symbol used for "1" primary unit of the digital asset
- `decimals` - almost all assets use *fixed-point arithmetic* (discussed below) for precise calculation
- `units` - an optional set of smaller named denominations of the digital asset, such as `cents` or `wei`

You can upload a custom `icon` for each asset, and set a `color` that will be used in graphs.

#### Wallets[​](./index.md#wallets "Direct link to Wallets")

[Link to reference](../reference/wallet/index.md)

Each `wallet` is a unique identity that can hold value, in one or more digital assets.

There are two primary types of Wallet:

1. `kms` - bound to a key integrated to the Kaleido platform via the Kaleido key management service (which supports many backend key storage systems). This key is available to the platform to perform signing operations.
2. `readonly` - bound to a set of `identifiers` (see below) that are pre-configured so you can see and query the balance and history of the wallet in various assets, but cannot directly act using that wallet's authority. This is useful for smart contract based wallets (account abstraction), digital escrow accounts, and various other scenarios.

#### Identifiers[​](./index.md#identifiers "Direct link to Identifiers")

[Link to reference](../reference/identifier/index.md)

A single wallet might have holdings in various assets, and those assets might be in different blockchains.

Because each blockchain has a different system for identifying the same public key, we allow each asset to specify a required `identifierType` that a wallet will use when holding value in that digital asset.

`eth_address` for example is a common `identifierType` that would be used for ERC-20 tokens, as well as the native gas token (`ETH` token) of a particular blockchain L2, L1 or permissioned chain.

#### Accounts[​](./index.md#accounts "Direct link to Accounts")

[Link to reference](../reference/account/index.md)

An `account` is the combination of an `asset` and a `wallet`, and is represented by an `identifier` of the correct type for that digital asset.

> In order for accounts to appear in the list of accounts for a wallet or asset, you must `connect` the wallet and the account. This can be done manually, or occurs automatically when you submit a `request`.

#### Requests[​](./index.md#requests "Direct link to Requests")

[Link to reference](../reference/request/index.md)

To act via the wallet service with the authority of a wallet (e.g. using the signing key), you submit a `request`.

Requests are not directly performed by the wallet service, rather they are delegated to a suitable backend - the blockchain orchestration engine and connectors built into the Kaleido Custody product (powered by Hyperledger FireFly).

- To ensure exactly once submission an `idempotencyKey` should be supplied on every request, to avoid duplication on retry of submission if any errors or timeouts were to occur
- When the `status` of a `request` is queried, the backend is called to determine the status

Every request references both an `asset` and a `wallet`.

Each request has an `operation` associated with it, which must be pre-configured on the `asset`.

#### Operations[​](./index.md#operations "Direct link to Operations")

Assets can have all kinds of `operations`, and each operation specifies a `schema` that validates the inputs to that operation.

These operations do not have to be directly related to movement of value on the digital asset - they might be governance or policy related to blockchain transactions.

By configuring these operations on the asset, you can expose carefully curated sets of operations to applications/users via the wallet service. Some might directly call the blockchain. Others might invoke other policy tasks ahead of submitting transactions to the blockchain.

Each operation is connected to a `backend` (see below) and two mappings are configured (using [JSONata](https://jsonata.org/)) to control how the operation inputs are handled:

1. `fieldMapping` - extracts from the supplied `input` and `account` optional `from`/`to`/`amount` fields that are stored directly on the `request` object for filtering/sorting.
2. `backendMapping` maps the supplied `input` and `account` to the structure that is required by the chosen backend, such as the input to a FireFly API call.

#### Transfer operations[​](./index.md#transfer-operations "Direct link to Transfer operations")

The most common type of operation is a `transfer`, and a user experience is provided that allows a business user to perform a transfer on any asset in the system that has the transfer `operation` defined correctly.

The Kaleido platform defines the transfer operation as having three mandatory fields:

- `from` (`string`) - the source account for the transfer (optional)
- If not supplied, then the `identifier` of the chosen `wallet` is expected to be used instead
- `to` (`string`) - the target account for the transfer
- `amount` (`string`) - a whole integer value for the amount to transfer
- The whole integer input for the asset using *fixed-point arithmetic* (discussed below)

The Kaleido wallet gives you tools to map any underlying smart contract to this interface, using the layers of the Kaleido platform.

The diagram below show the end to end mapping for an ERC-20 Smart Contract on an EVM, assuming a mapping to a function interface such as:

```
function transferFrom(address _from, address _to, uint256 _value) public returns (bool success)
```

[![Kaleido wallet - configuring assets with transfer support](../../../../../assets/docs.kaleido.io/platform/assets/images/wallet_transfer_support_for_assets-ab1366752f5fd0b91b7adc61614c297c.svg)](https://docs.kaleido.io/platform/images/wallet_transfer_support_for_assets.svg/)

An example of the Asset definition would be:

```
name: Example Coinssymbol: XMPLaccountIdentifierType: eth_addressprotocolId: "0xfdf4e0991ff42aee4f9c58de2a884992f6a7e0e1"config:  decimals: 18  units: [] # you can optionally define smaller units in additional to the whole symbol units  # Define how transfers are indexed  transfers:    backend: am-asset-manager    # The reference indexers in the docs use this naming convention for an ERC-20 transfer pool    backendId: pool-0xfdf4e0991ff42aee4f9c58de2a884992f6a7e0e1  operations:    # Define the transfer operation    transfer:      backend: ff-firefly1      # The JSON schema requires "to" & "amount", and in this example allows more      # additional options to be passed through to FireFly if supplied.      schema:        {          "type": "object",          "properties":            {              "from": { "type": "string" },              "to": { "type": "string" },              "amount": { "type": "string" },              "options": { "type": "object", "additionalProperties": true },            },          "required": ["to", "amount"],          "additionalProperties": false,        }      # The field mapping populates the data into the Request object that is stored on the request,      # and allows you to filter and sort requests using from/to/amount      # Note: JSONata is used to build the payload - so this is a string (not a JSON object)      fieldMapping: |        {            "from": $lowercase(request.input.from ? request.input.from : account.identifier),            "to": $lowercase(request.input.to),            "amount": request.input.amount        }      # The backend mapping builds the actual request for FireFly.      # The payload format for FireFly backends is exactly what can be passed to an "invoke" operation      # on a FireFly API, with the addition of two extra JSON properties      # - apiName: The name of the API to invoke      # - methodName: The name of the method on the API to invoke      #      # In this example no "location" is specified in the payload, so this is an example for      # a FireFly API that was generated to talk to a specific instance of a smart contract.      #      # Note: The "_from", "_to", "_value" parameters might not match your Smart Contract and need      #       to be set accordingly. For example the latest OpenZeppelin base contracts for ERC-20      #       use "from", "to", "value".      #       This backendMapping lets you abstract all of this complexity away from your users of the wallet.      #      # Note: JSONata is used to build the payload - so this is a string (not a JSON object)      backendMapping: |        {            "apiName": "erc20",            "methodName": "transferFrom",            "input": {                "_from": $lowercase(request.input.from ? request.input.from : account.identifier),                "_to": $lowercase(request.input.to),                "_amount": request.input.amount            },            "options": request.input.options,            "key": account.identifier        }
```

#### Transfers[​](./index.md#transfers "Direct link to Transfers")

[Link to reference](../reference/transfer/index.md)

Regardless of whether they were submitted through the Kaleido wallet, or by other parties and smart contracts in the ecosystem, every exchange of ownership on an `asset` is an important piece of information.

We call this a `transfer`.

Kaleido Digital Assets provides a [Data model](../../tokenization/datamodel/index.md) to model these transfers, and [Indexing](../../tokenization/indexing/index.md) to record confirmed transactions into the data model.

The Kaleido wallet does not duplicate these features, rather it allows you to map each `asset` to a list of transfers that are separately being indexed into the data model.

Then these can be viewed via UX or API through the Kaleido wallet, with all of the amounts displayed via the processing of *fixed-point arithmetic* (see below) configured for that asset in the Kaleido wallet.

Each entry in the balance changes list contains:

- `amount` - the amount transfers
- `from` - the `identifier` of the source account (such as an Ethereum address)
- `to` - the `identifier` of the target account

There are two sub-categories of `transfer`, which are special because they do not preserve the total amount of value in the ecosystem:

1. `mint` - where there is no `from` account - the total supply of the digital asset grows
2. `burn` - where there is no `to` account - the total supply of the digital asset is reduced

#### Balance changes[​](./index.md#balance-changes "Direct link to Balance changes")

[Link to reference](../reference/balancechange/index.md)

While a list of `transfers` shows the movement of value between accounts, a list of `balance changes` shows the sequential effect each transfer has on an individual `account`.

Balance changes are also indexed into the `data model`, and connected to the Kaleido wallet for each asset.

They provide a different view - a ledger of transactions from the perspective of an `account`.

Each entry in the balance changes list contains:

- `account` - the `identifier` for the account affected
- `amount` - the delta that is applied to the balance as a result of this change - positive or negative
- `balanceBefore` - when correctly indexing all balance changes in order, this represents the actual balance at the time of the change, to which the amount is applied as a delta
- `balanceAfter` - the new balance after the balance change is applied

These balance changes are used to draw graphs of the amount of a digital asset held in a wallet over time.

#### Note on scale[​](./index.md#note-on-scale "Direct link to Note on scale")

In a transparent ecosystem (like an ERC-20 smart contract), everyone is automatically able to view the raw blockchain data of every transfer and balance change. Thus everyone can validate the balance of any account and the total supply.

For these transparent ecosystems the `data model` can be populated with every `balance change` and `transfer` from the public ecosystem, but the volume of these might be very high for a popular ERC-20. As such Kaleido provides capabilities to re-use a large index of transfers as a service, hosted separately to your Kaleido platform instance.

The Kaleido wallet can be configured to use this index as a source of transfer and balance change information, instead of building a custom index for each digital asset in your own data model via indexing.

#### Note on privacy[​](./index.md#note-on-privacy "Direct link to Note on privacy")

In a privacy preserving ecosystem, visibility into the transfers is limited so only certain parties have the data to decode transfers recorded via the ledger (or the capability to decrypt that data). The trust model for validating ownership of some tokens, or the total supply, is typically more complex.

### Backends[​](./index.md#backends "Direct link to Backends")

The Kaleido wallet does not replace the Web3 Middleware and indexing functionality of the Kaleido platform, rather it complements it with a layer of organization/curation allowing many different integrations to blockchain Digital Asset ecosystems to be surfaced in a consistent way to applications and users.

Due to this, each `asset` must be bound to some `backend` services in Kaleido in order for operations to be performed, and history to be viewed.

Each Kaleido wallet can be bound to other services in the Kaleido platform, and those bound services can be configured in each `asset` to implement:

1. `operations` - Hyperledger FireFly services provide API enablement of smart contracts
2. `transfers` - Kaleido asset manager services provide indexing of `transfers` and `balance changes`

#### Fixed-point arithmetic[​](./index.md#fixed-point-arithmetic "Direct link to Fixed-point arithmetic")

Fungible digital assets across blockchain / DLT ecosystems, use a form of calculation called fixed-point arithmetic.

This states that every number is represented as a whole integer, which includes a number of `decimals` of precision built into that number.

Let's look at two examples.

A simple financial tool with `2 decimals` of precision, denoted in `$` and `¢`.

- A value of `$299.99` would be stored in the system as `29999`
- A value of `$0.1` would be stored in the system as `10`
- A value of `99¢` would be stored in the system as `99`

A more common ERC-20 fungible digital asset with `18 decimals` of precision

- A value of `299.99 Coins` would be stored as `299990000000000000000`
- A value of `0.1 Coins` would be stored as `100000000000000000`
- A value of `0.99 Coins` would be stored as `990000000000000000`
- A value of `0.000000000000000001 Coins` would be stored as `1`

This system is very powerful for blockchains, as it means all calculations "on-chain" (in an EVM or other smart contract) can be performed as simple `integer` operations, using integers that have been scaled up by the `factor` appropriate to the number of `decimals`.

So for our example above the `factor` to multiply every decimal fractional input value by is 10^18, or `1000000000000000000`. We commonly refer to this factor by the shorthand `18`.

However, for humans interacting with a system this is very prone to confusion. The numbers are large and hard to read.

#### Units[​](./index.md#units "Direct link to Units")

To try and tackle this complexity, many blockchain digital assets provide smaller units of precision.

For example `ETH` (which is an `18 decimal` system) provides the following units:

| Unit | Factor | Integer value | Value in `ETH` |
| --- | --- | --- | --- |
| `wei` | `0` | `1` | `0.000000000000000001` |
| `kwei` | `10^3` | `1000` | `0.000000000000001` |
| `mwei` | `10^6` | `1000000` | `0.000000000001` |
| `gwei` | `10^9` | `1000000000` | `0.000000001` |
| `szabo` | `10^12` | `1000000000000` | `0.000001` |
| `finney` | `10^15` | `1000000000000000` | `0.001` |
| `ETH` | `10^18` | `1000000000000000000` | `1` |

The Kaleido wallet provides the ability to model these on an asset, in a flexible way - with your own naming on a per asset basis.

For example, you could define a system like this according to the SI units for an `18 decimal` coin:

| Unit | Factor | Integer value | Value in `Coins` |
| --- | --- | --- | --- |
| `a`/`atto Coins` | `0` | `1` | `0.000000000000000001` |
| `f`/`femto Coins` | `10^3` | `1000` | `0.000000000000001` |
| `p`/`pico Coins` | `10^6` | `1000000` | `0.000000000001` |
| `n`/`nano Coins` | `10^9` | `1000000000` | `0.000000001` |
| `µ`/`micro Coins` | `10^12` | `1000000000000` | `0.000001` |
| `m`/`milli Coins` | `10^15` | `1000000000000000` | `0.001` |
| `Coins` | `10^18` | `1000000000000000000` | `1` |

#### Unit formatting[​](./index.md#unit-formatting "Direct link to Unit formatting")

[Link to reference](../reference/valueformatted/index.md)

The Kaleido wallet provides APIs and UX to help humans provide these values as input and visualize them as outputs - in a way that removes the ambiguity of exactly how much is being transferred.

- We provide an input box in our UX (and API called `formatdecimal` for your own wallet apps) that lets you input the decimal fraction `value` like `12.34`, plus the `units` like `gwei` and the system will convert this into the full `integer`.
- We return all values on `transfers`, `balancechanges` and `requests` in multiple forms automatically (in a JSON structure on the API):
- The `integer` value - the actual value that will be used in arithmetic on the blockchain, according to the configured `decimals` on the asset, such as `123400000000`
- The `symbol` for the whole units
- The `symbolDecimal` which is a decimal value like `0.0000001234` or `-0.0000001234` in the whole units of the asset
- The `unit` that has been picked for display, which is the smallest unit larger than the value, such as `gwei`
- The `unitDecimal` which is the decimal value in that unit, such as `123.4` or `-123.4`
