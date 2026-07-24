---
title: "Create Your New Firefly System"
source: https://docs.kaleido.io/baas/using-kaleido/quick-start-firefly/first-firefly
scraped_at: 2026-07-24T12:50:19.025Z
---

# Create Your New Firefly System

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
- Memberships are bound to nodes, services, and security credentials. Adding additional memberships is a useful technique for networks where resources need to be proxy operated, or in scenarios where an operator wishes to mock out the future participation of a decentralized network.

> We will proceed with a single membership for now but instructions on how to add a new membership can be found at the bottom of this page for those who wish to mock out a multi-party network.

![Example Memberships](../../../../../assets/docs.kaleido.io/baas/assets/images/example_memberships-ce232e474e05ca93f90bd725ecc02451.png)

### Creating an Environment[​](./index.md#creating-an-environment "Direct link to Creating an Environment")

- Switch back to your business network home page by clicking the **Dashboard** tab in the lefthand navigation menu.
- Next, click the **Create Environment** button to generate your first blockchain namespace. An environment in Kaleido is an isolated domain with nodes, services, and security credentials confined solely to it. Each environment is its own unique blockchain.

![Create Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/empty_network-12a67c0fc821fd5f6ca1790881ba8908.png)

### Choosing an Environment Type[​](./index.md#choosing-an-environment-type "Direct link to Choosing an Environment Type")

- Kaleido offers two top-level environment types: Standard Blockchain Service and FireFly Private Network Sandbox.
- Choose the **FireFly Private Network Sandbox** tile and then click **NEXT**.

![FireFly Environment Type](../../../../../assets/docs.kaleido.io/baas/assets/images/environment_firefly-66054089390b9d334303f299d7777fc6.png)

- Ethereum and Hyperledger Fabric are currently the only supported blockchain protocols for FireFly environments.
- For the purpose of this walk-through, select the Ethereum tile and click **NEXT**.

![FireFly Protocol Select](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_creation_ethereum_new-a674241469011782177db7902893f683.png)

### Creating a FireFly Environment[​](./index.md#creating-a-firefly-environment "Direct link to Creating a FireFly Environment")

- Provide a name for your environment (e.g., `Development`) and click **NEXT**.

> Note that the Deployment Region is automatically inherited from your business network configuration.

![FireFly Environment Name](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_environment_name-18f9a4511fc9773c8321ff95604149ca.png)

- Next, choose your underlying Ethereum blockchain client and an associated algorithm.
- The choices are Geth/PoA, Quorum/IBFT, Quorum/Raft, Besu/PoA and Besu/IBFT. We recommend a simple Geth/PoA configuration.
- Choose your desired Ethereum configuration and click **FINISH**.

![FireFly Environment Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_environment_protocol-3d2e8596ad88ef329ad55380b6770b87.png)

### Deploy your FireFly Resources[​](./index.md#deploy-your-firefly-resources "Direct link to Deploy your FireFly Resources")

- At this point your FireFly environment is simply an empty namespace containing your Ethereum configuration.
- Click the **CREATE SUPERNODE** button to begin setting up your first FireFly Supernode.

![FireFly Get Started](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_get_started-fb8cc898cbd14b52c8cb8065d46d2f0f.png)

#### Configure your First Node[​](./index.md#configure-your-first-node "Direct link to Configure your First Node")

- First, choose a name and membership for your node.
- Your default membership is available for usage at this stage.
- In the below example `n1` is bound to `Sample Organization` membership (default).
- Click **NEXT**.

![FireFly Create Nodes](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_create_node-71a5094dc80f854733babce76c17435a.png)

- Next, you will map your FireFly Node to a new or existing blockchain node and a new or existing ipfs runtime.
- Given the context of this quick start, we will create a new element for each.
- Click **NEXT**.

![FireFly Create Runtimes](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_create_runtimes-9ac152636b1ac2e73aa33b9c658b1489.png)

- Currently only small sized FireFly nodes are available.
- Remain on the small tile and click **FINISH**.

![FireFly Node Size](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_node_size-f26814a9e47f7aca39f707f4b5778e1d.png)

- Be patient here. The various runtimes need time to initialize and properly start, so this may take upwards of a minute.
- In total you are spinning up a member-owned blockchain node, a member-owned IPFS node and a system monitor node during this step.

#### Deploy your FireFly Contract[​](./index.md#deploy-your-firefly-contract "Direct link to Deploy your FireFly Contract")

- When all three runtimes transition to a `Started` state and the Initialize button appears next to the FireFly Node you have created, click **INITIALIZE**.

![FireFly Initialize](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_initialize_environment-95d428e92a2f2d9c706ef87b3145fa7b.png)

- Now you will need to select the signing identity for the Firefly Node you have created.
- For this quick start, keep the default value which defaults to your own signing account.

> Behind the scenes Kaleido is generating you an application namespace, compiling the core FireFly smart contract (since FireFly requires a deployed Smart Contract to sync activity to the chain) and promoting the source to your newly created FireFly environment.
- Click **INITIALIZE**.

![FireFly Initialize Node](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_initialize_node-dbd2e26e96d3493a9a3b77d57f9c5185.png)

- This process may take upwards of a minute.
- If the FireFly node is successfully initialized, you'll see an environment overview screen with all runtimes in a Started state.

![FireFly Environment Initialized](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_initialized_environment-4fbaa853f7e6470ecb5e3d65ed6107d8.png)

#### Creating a Multi-Party Network[​](./index.md#creating-a-multi-party-network "Direct link to Creating a Multi-Party Network")

- For those interested in creating a multi-party network, you can do so by adding a new membership and deploying a second FireFly Node.
- Navigate to **GOVERNANCE** then click **MEMBERSHIPS**.
- Click **ADD MEMBERSHIP** in the top right and enter the name of your second membership.
- Click **ADD** and you should see your new membership appear as a block.

![FireFly Membership Add](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_new_membership-94814ec79b8bb9dddf252224ab89f3f7.png)

- In the **ENVIRONMENT** tab, navigate to **DASHBOARD** and select **CREATE NEW** under FireFly Nodes.
- In the first prompt, select the name of the new membership.
- In the second prompt, create a name for a new FireFly node.

> In the below example, 'n2' is tied to the 'Sample Organization 2' membership.

![FireFly Membership Name](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_membership_name-6169c377e2fb1bb89b83d3be5ac3ec49.png)

- In the resulting prompts, create names for a new blockchain node and a new ipfs runtime.

![FireFly New Membership Runtimes](../../../../../assets/docs.kaleido.io/baas/assets/images/new_member_runtimes-24149d5df9c28b361ce0f6bc09df1482.png)

- Remain on the small tile and click **FINISH**.
- Wait for the Initialize button to appear next to the FireFly Node you have created, then click **INITIALIZE**.
- Follow the previous listed steps to **INITIALIZE** your second FireFly node.
- Once completed, your environment is now ready for use as a standard blockchain environment or as a FireFly multiparty system.

![FireFly Multi-Party](../../../../../assets/docs.kaleido.io/baas/assets/images/firefly_multiparty_setup-55a7e5375a49df2cc169b356b77e7739.png)
