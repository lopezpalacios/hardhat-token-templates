---
title: "Omnibus wallets"
source: https://docs.kaleido.io/platform/digital-assets/custody/omnibuswallets
scraped_at: 2026-07-23T15:53:37.868Z
---

# Omnibus wallets

Omnibus wallet account features allow you to implement an organizational structure of virtual and physical accounts in order to manage assets at scale.

![Omnibus wallets](../../../../../assets/docs.kaleido.io/platform/assets/images/b2b2c_account-e6970b8cb2b2ec7d5d26defb236abe4e.png)

> See the [Omnibus wallet recipe](../../../using-the-platform/recipes/omnibus-wallets/index.md) for a walkthrough to set up your own omnibus wallet structure.

## Omnibus root[​](./index.md#omnibus-root "Direct link to Omnibus root")

The omnibus wallet root object describes structure, and contains all of the child objects.

It designates the primary asset type that is under management within this account structure, and that is the asset type for all of the virtual accounts.

## Virtual accounts[​](./index.md#virtual-accounts "Direct link to Virtual accounts")

Virtual accounts provide an off-chain ledger of debits and credits, for example representing liabilities to customers.

## Deposit accounts[​](./index.md#deposit-accounts "Direct link to Deposit accounts")

Each virtual account can have zero or more deposit accounts associated with it.

These are flexible resources that can represent one of:

- On-chain wallet accounts with addresses to which deposits can be made that will be swept into the assets under management, via a [sweeping](../sweeping/index.md) tasks
- Kaleido provides advanced key management to factory create keys on demand for deposit account
- Deposit accounts might be single-use, or long lived deposit addresses for an investor
- Logical identifiers that are to be used as a destination `tags` or `memos` in a transfer, for blockchains or smart contracts that support direct deposit into the asset holding pool
- Other identifiers that track deposit/exchange of value from different asset classes or payments systems

Each deposit can have an asset associated with it, that might be a different asset to the primary asset of the omnibus wallet.

## Pools[​](./index.md#pools "Direct link to Pools")

Pools are groups of wallet accounts that hold partitions of assets under management within the pool.

Multiple pools can exist within an omnibus structure, to allow you to manage risk, and function.

Examples include:

- Withdrawal pools: Warm/hot wallets that are used to service instructions by investors to withdraw value
- Cold pools: Assets under management stored in protected key management, with advanced key storage, and policy enforcement to protect transfers
- Staking pools: Assets converted/wrapped in smart contract ecosystems that provide returns on investment via staking
- Multi-chain value: In advanced scenarios assets might be distributed between multiple chains/DLTs

For flexibility each pool can designate a different asset, so wrapping assets can be distinguished clearly from the primary asset.

## Pool accounts[​](./index.md#pool-accounts "Direct link to Pool accounts")

Each pool can have multiple accounts. The accounts within a pool are grouped together, and convenience function is provided to view the pool as a whole across the shards, which might be maintained for risk (max value per shard) or performance (withdrawal worker pools).
