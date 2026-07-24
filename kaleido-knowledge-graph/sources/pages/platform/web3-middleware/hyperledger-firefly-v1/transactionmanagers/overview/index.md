---
title: "Transaction manager"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview
scraped_at: 2026-07-23T16:10:46.866Z
---

# Transaction manager

The Kaleido platform provides a robust and customizable transaction manager that is built upon the [Firefly Blockchain Connector Framework](https://hyperledger.github.io/firefly/latest/overview/key_components/connectors/#blockchain-connector-framework). It is equipped with a customized enterprise transaction handler that provides a comprehensive, efficient and reliable transaction signing and management capability.

### Blockchain connection and event processing[​](./index.md#blockchain-connection-and-event-processing "Direct link to Blockchain connection and event processing")

In order to connect to a blockchain network, you must at least provide either a connection to an EVM Gateway service (which in turn points to a backend set of nodes), or the JSON-RPC endpoint URL for the chain you wish to connect to.

Optionally, you can:

- provide authentication credentials and other HTTP client related settings to establish secure and reliable connections between the transaction manager and the blockchain network.
- customize the polling and caching settings for retrieving data from the blockchain network to control the performance and the computing resource consumption of the transaction manager.
- configure the event listener to control the blockchain event indexing speed and depth.
- set the confirmations settings to define the "finality" of managed transactions.

### Transaction management settings[​](./index.md#transaction-management-settings "Direct link to Transaction management settings")

Using the pre-configured settings, the enterprise transaction handler can handle most of the use cases and provide a robust management strategy for blockchain transactions. However, to achieve more customized behavior, you will need to understand how transaction management works in the Kaleido platform so that you can do more advanced tuning for your specific requirement. For more information see [Transaction Management](../transactionmanagement/overview/index.md).
