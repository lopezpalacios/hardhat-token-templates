---
title: "FireFly services"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/services
scraped_at: 2026-07-23T16:10:43.221Z
---

# FireFly services

A FireFly service defines a connection to a distinct blockchain, a default signing key to sign transactions with, and optionally an IPFS connection. These chains are connected through a public RPC endpoint (including Kaleido-created chains). Any EVM chain is supported and a RPC URL (and optionally a chain ID) must be provided; these details for public connectivity can be found on each chain's respective docs site. For example, information for Polygon can be found [here](https://wiki.polygon.technology/docs/pos/reference/rpc-endpoints/).

Smart contracts that are created can be deployed to multiple FireFly services at the same time. This is how a single smart contract can be simultaneously deployed onto multiple chains.

## Creating a FireFly Service[​](./index.md#creating-a-firefly-service "Direct link to Creating a FireFly Service")

To create a FireFly service on the Kaleido platform, click on "Services" in the left navigation bar, then click on "Add Service" and select "Hyperledger FireFly". Each service needs to be provided with a name and values for the following configuration:

- Transaction manager - an existing transaction manager representing the connection to the blockchain you want to connect the FireFly service to (see [transaction managers](../../transactionmanagers/overview/index.md) for more details).

Optionally the following can be specified for the FireFly service:

- IPFS - provide connection information to an IPFS for off-chain storage (see [IPFS](../../../../chain-infrastructure/ipfsnodes/overview/index.md) for more details)
- Private data manager - to enable the FireFly service for private data exchange select a private data manager (see [private data manager](../../privatedatamanager/privatedata/index.md) for more details)
- Default signing key - a default key for signing transactions with when using this service. This key resides in a keystore that exists in the key manager that is bound to the currently selected transaction manager (see [Keystore & key management](../../../key-management/introduction/index.md) for more details).
- Multiparty - provide connection details for using this mode if you wish to use the Kaleido platform to upload, download, and publish your data, as well as pinning it to your blockchain transactions, but do not wish to join a [Multi-party System](https://hyperledger.github.io/firefly/latest/overview/multiparty/).

![Create Firefly Service](../../../../../../assets/docs.kaleido.io/platform/assets/images/createnamespace-32b2214d0ec5a33f0b76abfc4672eadf.png)
