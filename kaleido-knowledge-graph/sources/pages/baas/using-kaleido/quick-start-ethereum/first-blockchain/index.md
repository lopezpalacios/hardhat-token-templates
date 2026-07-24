---
title: "Create Your New Ethereum Blockchain"
source: https://docs.kaleido.io/baas/using-kaleido/quick-start-ethereum/first-blockchain
scraped_at: 2026-07-24T12:50:16.030Z
---

# Create Your New Ethereum Blockchain

Now that you've created an account and established your business organization, let's go ahead and build out your first business network and underlying blockchain. Kaleido supports Enterprise Ethereum, Corda and Hyperledger Fabric as standard blockchain protocol providers, as well as a multi-party orchestration framework called FireFly. Regardless of your environment/protocol choice, the first step is to establish a business network that will serve as the parental resource for blockchain environments and the various runtimes within.

### Create a Business Network[​](./index.md#create-a-business-network "Direct link to Create a Business Network")

- Visit [\[https://console.kaleido.io\](https://console.kaleido.io/)](https://console.kaleido.io/) and enter your organizational email + password to login.
- Click the **Create Network** button in the middle of the page.
- Provide a name for your business network and optionally include some legalese or rhetoric describing your network mission. Click **NEXT**.

![Business Network](../../../../../assets/docs.kaleido.io/baas/assets/images/business_network-14b3a153dc688fe05513ddaf835dbef4.png)

- Select a cloud provider and underlying region to serve as the home region for your network. This will, in turn, whitelist the selected cloud provider and underlying region, and is where your resources will be hosted on the Starter Plan. The choices are AWS US East, AWS EU Central, AWS APAC Southeast, AWS APAC Northeast, Microsoft Azure US West, and Microsoft Azure France. Click **NEXT**.

![Home Region](../../../../../assets/docs.kaleido.io/baas/assets/images/home_region-192e85470834a29a5477f85f41138208.png)

- Note that multi-region consortia are not available on the Starter Plan. If you wish to enable multi-region capabilities, refer to the [Manage Plan](../../plans/index.md#managing-your-plan) section for instructions on upgrading your subscription. Click **Finish** to finalize your consortium.

![Enable Multi Region](../../../../../assets/docs.kaleido.io/baas/assets/images/enable_multi_region-d2082c138a704a7fd6d3b1efc9d67687.png)

- At this point, your business network is simply a namespace with an underlying home region, a name, and your Kaleido organization existing as the sole membership.

![Empty Consortium](../../../../../assets/docs.kaleido.io/baas/assets/images/empty_network-12a67c0fc821fd5f6ca1790881ba8908.png)

- In the lefthand navigation menu, click the **Governance** tab and then **Memberships** to see the existing memberships in your business network. As the founder, your organization is automatically attributed to the first membership in the network. You can add additional memberships by clicking the **ADD MEMBERSHIP** button under your current memberships. Any subsequent memberships will be bound to your organization.
- Memberships are the Kaleido resource that is bound to nodes, services, and security credentials. Adding additional memberships is a useful technique for networks where resources need to be proxy operated, or in scenarios where an operator wishes to mock out the future participation of a decentralized network. For this quick start, we will proceed with a single membership.

![Example Memberships](../../../../../assets/docs.kaleido.io/baas/assets/images/example_memberships-ce232e474e05ca93f90bd725ecc02451.png)

- Switch back to your business network home page by clicking the **Dashboard** tab in the lefthand navigation menu.
- Next, click the **Create Environment** button to generate your first blockchain namespace. An environment in Kaleido is an isolated domain with nodes, services, and security credentials confined solely to it. Each environment is its own unique blockchain.

![Create Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/create_environment-ae5f6bc7ab3c6dd9260dba13a1881200.png)

### Choosing an Environment Type[​](./index.md#choosing-an-environment-type "Direct link to Choosing an Environment Type")

- Kaleido offers two top-level environment types: Standard Blockchain Service and FireFly Private Network Sandbox.
- Choose the **Standard Blockchain Service** tile and then click **NEXT**.

![Select Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/standard_blockchain_environment-b30679868f0e751391aad78d7f774857.png)

- The Standard Blockchain Service orchestration supports three protocol choices: Enterprise Ethereum variants (Geth, Quorum and Besu), Corda and Hyperledger Fabric.
- Choose the Ethereum tile and click **NEXT**.

![Select Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/select_protocol-64456166daf17d04d8f8122fb73d669a.png)

### Creating an Ethereum environment[​](./index.md#creating-an-ethereum-environment "Direct link to Creating an Ethereum environment")

- Provide a name for your environment (e.g., `Development`) and click **NEXT**. Note that the Deployment Region is automatically inherited from your business network configuration.
- Lastly, choose the protocol settings for your environment. You can choose between three-node clients - Geth, Quorum, and Hyperledger Besu - and their supported consensus algorithms.
- [Geth](../../../kaleido-platform/protocol/ethereum/geth/index.md) is the hardened Go implementation of the core Ethereum node. Compatible with clique PoA consensus.
- [Quorum](../../../kaleido-platform/protocol/ethereum/quorum/index.md) is a fork of Geth offering support for private transactions through its "Tessera" module. Compatible with Raft and Istanbul BFT.
- [Hyperledger Besu](../../../kaleido-platform/protocol/ethereum/besu/index.md) is a modular Java-based client designed specifically for enterprise requirements. Besu also supports private transactions and is compatible with clique PoA and Istanbul BFT.
- Take note of the `learn more` link on the right side of the screen. This will provide further information on the available node clients and their accompanying algorithms. **For a quick start experience, we recommend a simple Geth + PoA configuration**.
- Click **FINISH** to provision your environmental namespace.

![Ethereum Providers](../../../../../assets/docs.kaleido.io/baas/assets/images/select_ethereum_providers-8fd812095fee51f9ad5f5c15bc1e32d3.png)

### Add a Node to your Ethereum Environment[​](./index.md#add-a-node-to-your-ethereum-environment "Direct link to Add a Node to your Ethereum Environment")

- Now that the environment has been created, you can go ahead and add a blockchain node. A node will allow you to deploy smart contracts and perform meaningful chain-layer interactions. Ethereum nodes are the core runtimes responsible for transaction execution and consensus.

![Empty Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/ethereum_add_a_node-b9cf47334833f9da58a50895fb33f1ca.png)

- Click the **CREATE NODE** button in the middle of the screen.
- Use the dropdown menu and choose the available membership that you wish to bind the node to.
- Supply a name for the node (e.g. `Node 1`) and click **NEXT**.

![Node Name](../../../../../assets/docs.kaleido.io/baas/assets/images/node_name_membership-b9d8732f71eea5f442bae3c6730f2827.png)

- Click **NEXT** to skip the cloud integrations panel. These are unavailable on the Starter Plan. Refer to the [Manage Plan](../../plans/index.md#managing-your-plan) section of the docs if you wish to upgrade your subscription and subsequently apply cloud integrations.
- Leave the default configurations of "Small" and "Signer" on the final panel. Click **FINISH** to deploy the node.

![Small Node](../../../../../assets/docs.kaleido.io/baas/assets/images/small_node-3221ba9d8c960f6c5c6c26242c262562.png)

- Click on the breadcrumb for your newly created node and click **Add Node** to provision a second node. Use the same instructions used previously, supplying a name such as `Node 2`. Refer to the [How Many Nodes](https://docs.kaleido.io/faqs/how-many-nodes/) FAQ for details on the optimal number of nodes for your environmental configuration. Geth + PoA environments should have an odd total of signing nodes, which includes the system monitor.

![Add Second Node](../../../../../assets/docs.kaleido.io/baas/assets/images/add_second_node-c34e9f81aebecbfb2def8753bde7ee48.png)

- Click on the **Dashboard** tab for your environment to see the deployment status of your nodes. When the resources are green and have a state of `Started`, they are ready for use.
- Note that the environment also contains a rich set of functionality out of the box. These components include a block explorer, health and monitoring metrics, token explorers, address books, and RESTful transaction submission layers.

![Live Ethereum Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/live_ethereum_environment-44d00603da1a009c7939bad20ea66843.png)
