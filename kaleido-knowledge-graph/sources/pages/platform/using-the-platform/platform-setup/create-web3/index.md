---
title: "Web3 Middleware"
source: https://docs.kaleido.io/platform/using-the-platform/platform-setup/create-web3
scraped_at: 2026-07-23T15:54:31.223Z
---

# Web3 Middleware

Now that we have a blockchain network we need to create the other stacks that will integrate with Chain Infrastructure and start transacting on that network.

Web3 Middleware includes two product offerings:

- [FireFly v2 connectors](../../../web3-middleware/firefly-v2-connectors/connectors-overview/index.md) are the next generation of Web3 Middleware.
- [FireFly v1.x](../../../web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md) is the original orchestration engine for Web3 Middleware.

## Create a v2 Web3 Middleware[​](./index.md#create-a-v2-web3-middleware "Direct link to Create a v2 Web3 Middleware")

Select **Create Web3 Middleware** to start the guided experience for creating a new Web3 Middleware stack, and choose the **FireFly v2 connectors** product.

Now select the **besu** Chain Infrastructure stack at the top of the page as the ecosystem this middleware will connect to.

Give the Web3 Middleware stack a name, for example **web3**.

On the summary step it should detail that creating the Web3 Middleware will create the following resources:

- a workflow engine
- an EVM connector
- a key manager (if it doesn't already exist)

Once the stack has been created, click **Configure connector**. The wizard will guide you to create a set of connector resources which are the building blocks of your connector.

First review the **configuration profiles** which will be created for this connector to control how transactions are orchestrated. Optionally edit the default values for bespoke use cases.

Next review the complete collection of resources which will be created. Learn more about how these resources work together in the [**Connectors overview**](../../../web3-middleware/firefly-v2-connectors/connectors-overview/index.md).

- Configuration profiles
- Connector flows
- Chain standard API
- Chain standard stream

Click **Create** to create this collection of resources. The connector is now ready to use.

## Create a v1.x Web3 Middleware[​](./index.md#create-a-v1x-web3-middleware "Direct link to Create a v1.x Web3 Middleware")

Select **Create Web3 Middleware** then **Hyperledger FireFly v1.x** to start the guided experience for creating a new Web3 Middleware. The stack creation guide prompts you for all information needed to provision the services and resources for your Web3 Middleware stack.

For the benefit of this guide you can provide the following configuration for each step:

1. Name - **web3**
2. Select a protocol - **EVM**
3. Where is the chain running? - **In this environment**
4. Select a chain - **besu** (or select the Chain Infrastructure you want the Web3 Middleware to connect to)
5. What type of chain is the transaction manager connecting to? - **Permissioned chain**
6. What gas settings should this transaction manager be optimized for? - **Free gas**
7. Hyperledger FireFly: Select **Gateway mode**
8. Hyperledger FireFly: Select **No data publishing**
9. Storage: Select **No data storage**

On the summary step it should detail that creating the Web3 Middleware will create the following resources:

- a transaction manager
- a Hyperledger FireFly
- a key manager (if it doesn't already exist)

Click **Create** and the platform will co-ordinate the creation of those resources to completion.
