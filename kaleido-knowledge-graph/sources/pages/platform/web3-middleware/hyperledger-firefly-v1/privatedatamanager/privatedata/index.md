---
title: "Private data manager"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata
scraped_at: 2026-07-23T16:10:45.044Z
---

# Private data manager

Create a private data manager to store unstructured file data of any type; files, documents, images, reports, invoices etc. Data stored in the service is private by default.

You might later publish some of this data to a distributed filesystem like IPFS, or share some of this data privately with other members of a business network. These tasks are achieved using the orchestration APIs of Hyperledger FireFly.

Your private data manager can optionally be configured for data exchange within a Hyperledger FireFly multi-party network. In this case the private data manager will orchestrate secure transfer of both structured JSON and unstructured file data to other parties in the network. It will also store file data received from other parties.

You can choose to implement your own pinning and/or transfer of this data on the blockchain using custom smart contracts. In which case the private data manager provides a place to store private reference copies of the data you are pinning, and gives you access to the data management APIs of Hyperledger FireFly for upload, download and hash generation.

> Learn more about [Data Orchestration](../dataorchestration/index.md) in the features section.

## Data exchange configuration[​](./index.md#data-exchange-configuration "Direct link to Data exchange configuration")

Three modes of private data exchange operation are provided for your private data manager.

### None: Private data storage only[​](./index.md#none-private-data-storage-only "Direct link to None: Private data storage only")

Use this mode if you wish to use the Kaleido platform to upload, download, and publish your data, as well as pinning it to your blockchain transactions, but do not wish to join a [Multi-party System](https://hyperledger.github.io/firefly/latest/overview/multiparty/).

### Kaleido: End-to-end encrypted transfer over hosted Apache Kafka[​](./index.md#kaleido-end-to-end-encrypted-transfer-over-hosted-apache-kafka "Direct link to Kaleido: End-to-end encrypted transfer over hosted Apache Kafka")

Use this mode to connect multiple instances of the Kaleido platform together, using Kaleido as-a-service infrastructure for reliable end-to-end encrypted transfer of the data.

The instances can be owned and managed by separate organizations, and run independently in different cloud or on-premise infrastructure.

All instances connect to the managed Apache Kafka backbone of Kaleido, and resilient fault-tolerant transfer of data is performed using this hub-and-spoke model.

Data is encrypted end-to-end such that the managed Kaleido backbone never receives the unencrypted copy of the data, or has the keys to decrypt the data.

### HTTPS: Point-to-point transfer of data with mutual TLS[​](./index.md#https-point-to-point-transfer-of-data-with-mutual-tls "Direct link to HTTPS: Point-to-point transfer of data with mutual TLS")

Use this mode to connect together your Private Data Managers directly using a HTTPS transport, with mutual TLS transport level security.

If all of your FireFly services and Private Data Managers are located within a single instance, then the connectivity is managed automatically by the platform without any additional setup.

Point-to-point connections between instances are more complex than the hub-and-spoke model described above, as each instance must be able to receive inbound network connections from every other party in the network.

This requires cloud instance and network-level security design to implement correctly. Kaleido provides a number of tools to aid building this cross-instance networking.

> Please discuss your cross-instance networking requirements with our team to help you configure the underlying platform with the correct network security for your needs.

## Certificate management[​](./index.md#certificate-management "Direct link to Certificate management")

By default, for multi-party modes of operation (Kaleido, HTTPS) the platform will automatically generate the x509 certificate a private data manager uses for encrypting data in-transit.

When using the platform as software, you may wish to manage the certificate(s) instead, using your own certificate authorities and private keys, you can provide a key and certificate chain via the Advanced configuration of the private data manager.

> Learn more about the required configuration you must set in your [Self-Managed x509 Certificates](../certificates/index.md) in the features section.
