---
title: "Transaction engine"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionengine
scraped_at: 2026-07-23T16:10:48.694Z
---

# Transaction engine

A transaction engine coordinates the process of transactions of the assigned signing address. Each transaction will be processed by a transaction processor (details in the next section). For stages that require coordination between transactions, it relies on the transaction engine to perform a trigger action with input context to decide the next stage during each polling loop.

1. Polling - Check and poll new pending transactions into the in-flight transactions queue conditionally and then perform trigger actions on all the in-flight transactions. The minimum interval of the polling loop is configurable. Polling gets triggered every time the transaction queue has a state change that requires the transaction engine to coordinate between transactions.
2. Sequencing - Using an in-flight transactions queue to manage the process of all the pending transactions, and provide context information to each transaction processor in sequence through trigger actions. The maximum number of transactions in the transaction queue is configurable.
3. Balance control - For a blockchain network with gas fees, the transaction engine will retrieve the balance of a signing address before performing trigger actions on the transaction processors for each transaction. The balance and spend of previous transactions are provided as part of the trigger action input context so that the transaction processor can decide whether it should continue to the next stage. For example, if the previous transactions already used all of the balance of the signing address, the processor will not submit transactions onto the chain as it will hit an insufficient fund error. The handling strategy for when the balance of a signing address cannot be retrieved is configurable.
4. Auto-Fueling - When balance control is active, a user can set up auto-fueling to fuel the signing address based on the accumulated result of trigger actions and configuration. Check out [auto-fueling](../autofuel/index.md) for more info.

Transaction engines are managed by transaction engine controllers, and the states of transaction engines are used as inputs for the controller to perform scheduling tasks.

Here are the transaction engine states:

| State | Description |
| --- | --- |
| running | normal running state |
| waiting | waiting for signing address level actions (e.g. auto-fueling), the state of the transaction queue might not change |
| stale | the state of a non-empty transaction queue has not changed after a period of time (configurable). |
| idle | the transaction queue is empty |
| paused | the transaction engine is paused by the controller for fairness control |
| stopped | the transaction engine is stopped by the controller |

To understand the processing of the transactions managed by a transaction engine, please refer to the [transaction processor](../transactionprocessor/index.md) doc.
