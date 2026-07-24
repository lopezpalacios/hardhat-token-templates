---
title: "Gas management"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/gasmanagement
scraped_at: 2026-07-23T15:55:43.568Z
---

# Gas management

The Kaleido platform provides advanced settings for configuring Gas Price and Gas Limit on a specific blockchain connection.

- Gas Price is the price that a user is willing to pay for each unit of gas used in a transaction.
- Gas Limit is the maximum amount of gas that a user is willing to pay for a transaction.

The total transaction fee is calculated by multiplying the gas price by the gas limit.

#### Gas price settings[​](./index.md#gas-price-settings "Direct link to Gas price settings")

You can pick one of the following options for setting the gas price of each transaction.

> NOTE: When connecting to a Kaleido Blockchain, gas price settings will be pre-configured for you so that you won't see related settings in the user interface.

###### Query node for gas price[​](./index.md#query-node-for-gas-price "Direct link to Query node for gas price")

When this option is selected, the transaction management engine will query the connected blockchain node for the current gas price using the `eth_gasPrice` JSON/RPC call, and use that as the gas price for each transaction. Optionally, you can choose to cache the retrieved gas price over a period of time to avoid unnecessary node calls.

###### Fixed gas price[​](./index.md#fixed-gas-price "Direct link to Fixed gas price")

You can also provide a fixed gas price. You should only set this when the connected blockchain has a stable or fixed gas price. The acceptable value of this field must be one of the following format:

- `20000` - a number.
- `{"gasPrice": "20000"}` - a JSON object contains a single gas price field, same result as providing a number.
- `{"maxFeePerGas": "20000", "maxPriorityFeePerGas": "10000"}` - a JSON object contains [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559) fields.

###### Query oracle for gas price[​](./index.md#query-oracle-for-gas-price "Direct link to Query oracle for gas price")

For public blockchains, using a gas oracle can provide a more accurate gas price and a wider range of gas price options. You can connect the transaction management engine to an external gas price oracle by providing connection details of the REST endpoint.

If a well established gas oracle API (sometimes referred to as a "Gas Station") is available for your chosen network, we encourage you to configure it.

> NOTE: For most public blockchains using a well maintained gas oracle is significantly more accurate than querying the node for the latest gas price, and thus your transactions are less likely to stall

A gas oracle template can be provided to parse the response object into the expected format documented in the [Fixed gas price](./index.md#fixed-gas-price) section. The template must be a [text/template](https://pkg.go.dev/text/template).

Example JSON response from the gas oracle:

```
{    "safeLow": {        "maxPriorityFee":30.7611840636,        "maxFee":30.7611840796        },    "standard": {        "maxPriorityFee":32.146027800733336,        "maxFee":32.24712781673334        },    "fast": {        "maxPriorityFee":33.284344224133335,        "maxFee":33.284344240133336        },    "estimatedBaseFee":1.6e-8,    "blockTime":6,    "blockNumber":24962816}
```

To pick the standard gas price, we can use the following template to parse the response into the EIP-1559 format:

```
{"maxPriorityFeePerGas": {{.standard.maxPriorityFee | mulf 1000000000.0 | int }},"maxFeePerGas": {{ .standard.maxFee | mulf 1000000000.0 | int }}}
```

Certain blockchains might not support EIP-1559 format transaction submission, and might require the earlier format where a single number was used for the `gasPrice`.

In this case you can use the following template to parse the response into a number:

```
{{.standard.maxFee | mulf 1000000000.0 | int }}
```

#### Gas limit settings[​](./index.md#gas-limit-settings "Direct link to Gas limit settings")

In order to scale the transaction management engine to handle a large volume of transactions, avoiding gas estimation through blockchain node calls for every single transaction submission is important. One way to achieve this is to submit a transaction with a gas limit pre-calculated.

For smart contract methods with simple logic, the required gas between invocations will be the same. The Kaleido platform offers an option to cache gas limit for each unique combination of a deployed smart contract address and method name, so that you don't need to pre-calculate gas limit for smart contract methods with simple logic.

For smart contract method invocations that require varied gas, you can pre-set the `gas` parameter when submitting a transaction through the Kaleido platform API to avoid a gas limit calculation.

As the gas limit estimation is not 100% accurate, you can also set a gas estimation factor to add extra headroom based on that estimation.
