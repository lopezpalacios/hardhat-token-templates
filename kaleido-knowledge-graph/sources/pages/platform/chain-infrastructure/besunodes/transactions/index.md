---
title: "Submitting transactions and deploying contracts"
source: https://docs.kaleido.io/platform/chain-infrastructure/besunodes/transactions
scraped_at: 2026-07-23T16:09:08.571Z
---

# Submitting transactions and deploying contracts

### Transaction types and related configuration options[​](./index.md#transaction-types-and-related-configuration-options "Direct link to Transaction types and related configuration options")

The Besu nodes in the Kaleido platform support the latest EVM specifications for permissioned chains. This includes support for the following transactions types and EIPs:

- Frontier (or legacy) transactions
- Requires the `berlin` fork (enabled by default)
- EIP-1559 transactions
- Requires the `london` fork
- EIP-3855 (`PUSH0`) transactions
- Requires the `shanghai` fork

The version of Besu software used in the platform can be configured to support all of these transaction types but the default behaviour is to support only `Frontier` transactions. In order to configure a Besu network to support EIP-1559 or EIP-3855 transactions you must configure your network to have the `london` and/or `shanghai` forks enabled.

This can be done either from the very first block (the `genesis` block) when you first create the network, or at a later block if the network has already mined some blocks.

Note: Ethereum forks are cumulative so enabling a recent fork implicitly enables any intermediate forks. E.g. configuring the `shanghai` fork automatically enables the `london` fork and hence enables support for EIP-1559 transactions. It is not possible to enable only later forks.

### Blocks or timestamps[​](./index.md#blocks-or-timestamps "Direct link to Blocks or timestamps")

Historically Ethereum forks were enabled by specifying a future block number to enable the new fork. When the nodes in the chain reach the chosen block number they all start working at the new fork specification.

In the most recent Ethereum fork (`shanghai`) Ethereum moved from enabling forks at a specific block number to enabling forks at a specific time. This can make it easier to plan chain upgrades as it allows you to choose ***when*** the upgrade should take place without having to calculate when a given block number is likely to be reached.

### Configuring the `london` fork[​](./index.md#configuring-the-london-fork "Direct link to configuring-the-london-fork")

To enable the `london` fork on a Besu network in the Kaleido platform, set the `EIP block configuration` field of the network to the block that the fork should apply from. E.g.

```
{"londonBlock": 12345}
```

Remember to ensure that the block number is sufficiently far in the future for you to complete the configuration changes for all of the nodes before the block is reached. The `eth_blockNumber` JSON/RPC call can be used to determine the current block number for a chain. The `block period` of the network determines how often new blocks will be mined, so an approximate calculation can be used to determine how many blocks will be mined every minute. E.g. for a block period of 2 seconds the chain height will typically increase by 30 blocks every minute, or 1800 blocks every hour. To upgrade the chain in 1 hour configure the `londonBlock` number to be `current height + 1800`. It is important to remember that if some of the validator nodes are not running, blocks will be mined less frequently than the configured `block period`.

### Configuring the `shanghai` fork[​](./index.md#configuring-the-shanghai-fork "Direct link to configuring-the-shanghai-fork")

To enable the `shanghai` fork on a Besu network, set the `EIP block configuration` field of the network to the Unix timestamp (in seconds since `Jan 1 1970`) when you want the upgrade to take place. E.g.

```
{"shanghaiTime": 1715095980}
```

For example if you want it to take place in 1 hour set the `shanghaiTime` to `current time in seconds + 3600`

### Issues related to incompatible transactions or other chain configuration[​](./index.md#issues-related-to-incompatible-transactions-or-other-chain-configuration "Direct link to Issues related to incompatible transactions or other chain configuration")

#### 1. `INVALID_OPERATION`[​](./index.md#1-invalid_operation "Direct link to 1-invalid_operation")

You may see this error returned directly to your application if you are deploying contracts using your own tooling, or it may be included in a FireFly error message if you are deploying contracts through FireFly e.g.

`FF10111: Error from ethereum connector: Transaction processing could not be completed due to an exception: INVALID_OPERATION`

When you compile a transaction into bytecode and submit it to an Ethereum blockchain, it must be compiled in such a way that it will be compatible with the chain it is submitted to. Enhancements to the Ethereum Virtual Machine (EVM) specification are not typically backwards compatible. This can be because they introduce new fields to the Ethereum transaction format (as is the case with the `london` fork) or new op-codes for the EVM to understand (as is the case with the `shanghai` fork). If your application tooling and your blockchain are not configured in a compatible way you will receive errors on submitting the transactions. This could result in a transaction reverting and needing resubmission.

The `INVALID_OPERATION` error message is returned by Besu if it experiences an unsupported op-code while executing a transaction. The most common reason for this is due to submitting an EIP-3855 (`shanghai`) contract transaction to a chain that has not be configured to support the `shanghai` specification.

Solution 1: Re-compile the contract to be compatible with the pre-shanghai EVM specification. If using `solc` the `--evm-version=berlin` or `--evm-version=london` option can be used to do this. If using the Remix IDE choose the `berlin` or `london` EVM versions when compiling the contract.

Solution 2: Upgrade your Besu network to support `shanghai` transactions following the steps described earlier in this article.

#### 2. `CODE_TOO_LARGE`[​](./index.md#2-code_too_large "Direct link to 2-code_too_large")

You may see this error returned directly to your application if you are deploying contracts using your own tooling, or it may be included in a FireFly error message if you are deploying contracts through FireFly e.g.

`FF10111: Error from ethereum connector: Transaction processing could not be completed due to an exception: CODE_TOO_LARGE`

This issue is not related to the EVM version but is related to another Besu network configuration option: `contractSizeLimit`. The default contract size limit for a Besu chain is `24576` bytes. For some larger smart contracts this limit can be too small to allow the contract to be deployed. To increase the contract size limit for a Besu network configure the `EIP block configuration` option to include a new `contractSizeLimit` for the network.

Solution 1: To double the contract size limit set the following `EIP block configuration`:

```
`{"contractSizeLimit":49152}
```

(The maximum supported value is `2147483647`)

Solution 2: If your contact compiler supports running optimizations to reduce the size of the contract, try setting (or increasing) the number of optimizations to reduce the contract size.

### Setting multiple options[​](./index.md#setting-multiple-options "Direct link to Setting multiple options")

You may wish to enable multiple custom configuration options together, for example enabling the `shanghai` fork and increase the maximum contract size. The following screenshot shows an example of setting the `EIP block configuration` on a new Besu network to enable the `shanghai` fork from the genesis block and to increase the `contractSizeLimit` to a much larger value than the default:

![Example configuration](../../../../../assets/docs.kaleido.io/platform/assets/images/example-config-670ed17d3b99c027c0a0fc5884e84038.png)
