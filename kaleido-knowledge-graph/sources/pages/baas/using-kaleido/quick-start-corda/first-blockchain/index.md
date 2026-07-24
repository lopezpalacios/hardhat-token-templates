---
title: "Create Your New Corda Blockchain"
source: https://docs.kaleido.io/baas/using-kaleido/quick-start-corda/first-blockchain
scraped_at: 2026-07-24T12:50:14.568Z
---

# Create Your New Corda Blockchain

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

![Select Environment Type](../../../../../assets/docs.kaleido.io/baas/assets/images/corda_select_environment-f27e73e8b9a67c74a8c962108693ac4b.png)

- The Standard Blockchain Service orchestration supports three protocol choices: Enterprise Ethereum variants (Geth, Quorum and Besu), Corda and Hyperledger Fabric.
- Choose the Corda tile and click **NEXT**.

![Select Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/corda_protocol-c83bba3b6f36c5e21092a1c2b6b68809.png)

### Creating a Corda Environment[​](./index.md#creating-a-corda-environment "Direct link to Creating a Corda Environment")

Environment creation for Corda follows a nearly identical flow as that of an Ethereum environment.

- Provide a name for your environment (e.g., `Development`) and click **NEXT**. Note that the Deployment Region is automatically inherited from your business network configuration.
- Leave the default settings of Corda OS and Managed Notary, and click **FINISH** to provision your environmental namespace.

![Corda Config](../../../../../assets/docs.kaleido.io/baas/assets/images/provider_notary_config-7aacd17c7d1f0c36197285dcdfc05c44.png)

### Add a Node to your Corda Environment[​](./index.md#add-a-node-to-your-corda-environment "Direct link to Add a Node to your Corda Environment")

- Now that the environment has been created, let's go ahead and add a couple of nodes. Corda nodes receive incoming network transactions and are responsible for the execution of on-chain business logic.

![Empty Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/ethereum_add_a_node-b9cf47334833f9da58a50895fb33f1ca.png)

- Click the **CREATE NODE** button in the middle of the screen.
- Use the dropdown menu and choose the available membership that you wish to bind the node to.
- Supply a name for the node (e.g. `Node 1`) and click **NEXT**.

![Node Name](../../../../../assets/docs.kaleido.io/baas/assets/images/node_name_membership-b9d8732f71eea5f442bae3c6730f2827.png)

- Click **NEXT** to skip the cloud integrations panel. These are unavailable on the Starter Plan. Refer to the [Manage Plan](../../plans/index.md#managing-your-plan) section of the docs if you wish to upgrade your subscription and subsequently apply cloud integrations.
- Leave the default configuration of "Small" on the final panel. Click **FINISH** to deploy the node.

![Small Node](../../../../../assets/docs.kaleido.io/baas/assets/images/corda_small_node-be53967d3cc1a5faa81651d38a332157.png)

- Click on the breadcrumb for your newly created node and click **Add Node** to provision a second node. Our sample Corda application involves a bilateral transaction, so we want two nodes to execute the flow fully. Feel free to give the node a name such as `Node 2` and follow the same steps as above.

![Add Second Node](../../../../../assets/docs.kaleido.io/baas/assets/images/add_second_corda_node-79bb13403fe3808fc4ef7ba065646361.png)

- Click on the **Dashboard** tab for your environment to see the deployment status of your nodes. When the resources are green and have a state of `Started`, they are ready for use.

![Live Corda Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/live_corda_environment-10d166541f3597a42b2a5676f9cea968.png)
