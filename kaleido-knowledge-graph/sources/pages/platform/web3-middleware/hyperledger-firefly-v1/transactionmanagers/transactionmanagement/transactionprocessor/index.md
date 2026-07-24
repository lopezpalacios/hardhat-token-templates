---
title: "Transaction processor"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionprocessor
scraped_at: 2026-07-23T15:55:45.473Z
---

# Transaction processor

Transaction processor is part of the transaction engine, functioning as the state machine for transaction processing. It utilizes the concept of "stage" to enable parallel processing and takes in trigger action inputs from the transaction engine to achieve better process efficiency between transactions owned by the same signing address.

A transaction processor of a given transaction is started by a trigger action of the transaction engine polling loop. It then calculates the next stage of a given transaction from the DB record. Depending on the stage, it may utilize a separate thread to perform high latency actions (e.g. actions involving I/O requests, such as signing, gas price retrieval, etc.), or set up listeners that can bring the transaction into the next stage, or trigger another transaction engine polling loop for any action outputs that contribute to cross transaction coordination.

The diagram below shows an example workflow of submitting a blockchain transaction successfully with "sign" stage retried:

![transactionprocessor](../../../../../../../assets/docs.kaleido.io/platform/assets/images/transactionprocessor-f53262ed1455684a61ed2df846607266.png)

The following configurations are applicable to all transaction processing stages:

- Resubmit interval - The duration after which if the current stage doesn't have any changes, the transaction will reset the stage for a new submission
- Stage retry - The duration after which if a stage receives an error response, the transaction processor will retry the current stage.
- Persistence retry - The duration after which if the state change produced by the current stage cannot be persisted into the DB, the transaction processor will retry the persistence.

In the following sections, we will look at a list of stages that are worth noting to understand the lifecycle of transaction processing.

#### Estimate gas limit and retrieve gas price[​](./index.md#estimate-gas-limit-and-retrieve-gas-price "Direct link to Estimate gas limit and retrieve gas price")

For a detailed explanation of gas limit and gas price, check out [gas management](../gasmanagement/index.md).

Under some circumstances, the gas price returned by the gas management component can be too low to get the transaction mined on a blockchain. For example, the connected gas station API returned a lower gas price than the minimum gas price limit configured on the connected blockchain node.

When hitting errors that are related to low gas price from the previous submission, the enterprise transaction handler provides a mechanism to gradually increase gas price based on historical records when the gas price returned by gas management is lower than the recorded gas price. The percentage of the increment and the maximum gas price that it can be increased to, are both configurable.

#### Transaction message signing[​](./index.md#transaction-message-signing "Direct link to Transaction message signing")

After the gas limit and gas price are fetched for the transaction, it needs to be signed before being submitted to the blockchain network. The enterprise transaction handler is by default connected to a key manager service through an HTTP client for signing transactions. Depending on the keystore technology provider, the response time and concurrency support may differ. Therefore, the configuration of this specific HTTP client is customizable to tailor the engine to work with a specific keystore instance.

#### Transaction submission[​](./index.md#transaction-submission "Direct link to Transaction submission")

When the signed transaction message is received by the transaction processor, it will ask the transaction engine to queue a transaction engine polling loop. In the next polling loop, the transaction processor will get the balance and the spent of previous transactions from the trigger action input context and decide whether the transaction can be submitted onto the blockchain network.

The enterprise transaction handler provides the following features for transaction submission:

- Resiliency to network failures - Ensures the transaction hash for each transaction submitted is recorded on disk, so that it can recover from network failure of transaction submission requests and blockchain node synchronization issues.
- Built-in error handling - Error handling for common errors from mainstream blockchain node clients on the market. Smart decision-making on how to recover from those errors.

#### Transaction receipting and confirmation[​](./index.md#transaction-receipting-and-confirmation "Direct link to Transaction receipting and confirmation")

Enterprise transaction handler utilizes [Firefly Event Stream](https://hyperledger.github.io/firefly/latest/architecture/blockchain_connector_framework/#event-streams) to track and manage receipt and confirmation events.
