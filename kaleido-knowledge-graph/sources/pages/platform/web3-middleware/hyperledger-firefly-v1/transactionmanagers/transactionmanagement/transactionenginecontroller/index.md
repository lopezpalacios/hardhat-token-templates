---
title: "Transaction engine controller"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionenginecontroller
scraped_at: 2026-07-23T15:55:44.514Z
---

# Transaction engine controller

The transaction engine controller controls the lifecycle of all transaction engines. Each transaction engine is assigned a unique signing address.

In an EVM-based blockchain network, transactions of each account (we will use "signing address" as a generic term to refer to this concept in this article), are ordered by nonce. For a specific signing address, when a transaction with a specific nonce cannot be mined on a blockchain, it will block other transactions with greater nonces from being mined, but not transactions of other signing addresses. Therefore, each signing address gets a separate computation thread to manage and process transactions belonging to it.

The computation threads of the signing addresses are allocated using a "first come, first serve" strategy. You can customize the following configurations of this thread pool:

1. The maximum number of transaction engines in the pool
2. The duration after which the controller should attempt to stop a transaction engine once it entered the idle state.
3. The duration after which the controller should attempt to stop a transaction engine once it entered the stale state.
4. When the handler is overloaded (reached the configured maximum number of transaction engines), how long each in-flight transaction engine can run before it gets asked by the controller to stop.

For transaction engine states, please refer to the [transaction engine](../transactionengine/index.md) doc.
