---
title: "Transaction management"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview
scraped_at: 2026-07-23T16:10:47.784Z
---

# Transaction management

Managing and tracking transactions on a blockchain network efficiently requires a system with multiple components coordinating with each other in an optimized way. Depending on the configurations of blockchains you are working with, and the characteristics you value the most for a specific use case, you will also need different transaction management settings per blockchain.

The Kaleido platform provides a robust transaction management engine that comes with built-in default settings for different use cases, allowing you to optimize settings for a public chain or a permissioned chain. If you would like to work with more advanced use cases, the Kaleido platform provides an intuitive user interface allowing you to customize the settings of all the transaction management components listed below.

![overview](../../../../../../../assets/docs.kaleido.io/platform/assets/images/transactionhandleroverview-3564af3fd27db64765d01cd2c4157169.png)

As shown in the diagram above, when a transaction is received by the enterprise transaction engine, it will be processed by 3 components:

1. [**Transaction engine controller**](../transactionenginecontroller/index.md) - **schedules** transaction engines for different signing addresses, applies fairness control, and handles requests that require information cross signing addresses.
2. [**Transaction engine**](../transactionengine/index.md) - *bound to a single signing address*, **coordinates** transaction processing between transactions of the same signing address, and handles signing address level requests.
3. [**Transaction processor**](../transactionprocessor/index.md) - *bound to a single transaction*, a **state machine** for transaction processing. This uses the concept of "stage" to track and manage inputs, both from the transaction process action and the transaction engine, that changes the state of a transaction.

### Manual operations on managed transactions[​](./index.md#manual-operations-on-managed-transactions "Direct link to Manual operations on managed transactions")

The Kaleido transaction management system provides several manual operations that allow users to control the lifecycle and properties of managed transactions. These operations may be required in rare circumstances when something environmental prevents the transaction manager from delivering a transaction to the underlying blockchain.

The following manual operations are supported:

#### 1. Suspend[​](./index.md#1-suspend "Direct link to 1. Suspend")

- **Purpose:** Pause the processing of a pending transaction.
- **When to Use:** Use this operation if you need to pause a transaction, for example, to review its details, resolve an external dependency, or prevent it from being processed due to a detected issue.
- **Scope:** Only transactions that are in a *pending* state (i.e., not confirmed) can be suspended.
- **Effect:** The transaction is moved to a *suspended* state and will not be processed by the transaction engine until it is resumed.

#### 2. Update[​](./index.md#2-update "Direct link to 2. Update")

- **Purpose:** Modify certain properties of a suspended transaction. This should be used with caution as the underlying blockchain may be in the process of mining the previous version of the transaction.
- **When to Use:** After suspending a transaction, you may want to update its parameters (such as gas price, gas limit, or other configurable fields) before resuming processing.
- **Scope:** Only transactions that are in the *suspended* state can be updated.
- **Effect:** The specified fields of the transaction are updated, which will be submitted by the transaction engine once it is resumed. The engine will still manage the transaction and make updates to the transaction properties on resubmissions based on transaction manager configuration. All submitted transaction hashes will be recorded and tracked by the transaction engine.

#### 3. Resume[​](./index.md#3-resume "Direct link to 3. Resume")

- **Purpose:** Continue processing a previously suspended transaction.
- **When to Use:** Once you have reviewed and, if necessary, updated a suspended transaction, you can resume it to allow the transaction engine to continue processing.
- **Scope:** Only transactions that are in the *suspended* state can be resumed.
- **Effect:** The transaction is moved back to the *pending* state and re-enters the normal processing flow.

> **Note:** These manual operations are designed to give you fine-grained control over transaction processing. They are available via the Kaleido platform UI or API.

For more details on transaction states and the processing lifecycle, refer to the documentation for the [Transaction Engine](../transactionengine/index.md) and [Transaction Processor](../transactionprocessor/index.md).
