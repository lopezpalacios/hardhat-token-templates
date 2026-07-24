---
title: "Create Your New Fabric Blockchain"
source: https://docs.kaleido.io/baas/using-kaleido/quick-start-fabric/first-blockchain
scraped_at: 2026-07-24T12:50:17.689Z
---

# Create Your New Fabric Blockchain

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
- Choose the Fabric tile and click **NEXT**.

![Select Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/select_protocol_fabric-259954a3b97727e80fa966b7b13ba30c.png)

### Creating a Fabric environment[​](./index.md#creating-a-fabric-environment "Direct link to Creating a Fabric environment")

- Provide a name for your environment (e.g., `Development`) and click **NEXT**. Note that the Deployment Region is automatically inherited from your business network configuration.
- Leave the default choices of Fabric 2.4 and Raft consensus selected and click **FINISH**.

![Fabric Defaults](../../../../../assets/docs.kaleido.io/baas/assets/images/fabric_defaults-586a1648f971cf8b11304d64e435cbf3.png)

Kaleido adds immense simplification to your overall Fabric experience by abstracting underlying complexities like Certificate Authority management, network governance, chaincode lifecycles and channel orchestration. To learn more about what is happening under the covers, please refer to the available [Fabric protocol](../../../kaleido-platform/protocol/fabric/index.md) documentation in the "Kaleido Platform" section. In contrast, this documentation is positioned as a lightweight "happy path."

### Bootstrap your Fabric environment[​](./index.md#bootstrap-your-fabric-environment "Direct link to Bootstrap your Fabric environment")

- Now that the environment has been created, we can start to deploy the requisite Fabric building blocks.
- The first two runtimes that you need are a Certificate Authority and an Orderer Node. The Certificate Authority is responsible for registering and enrolling end user identities, and provides the underlying x509 PKI material needed for authentication. The Orderer Node is tasked with verifying and packaging endorsed transaction objects from client applications and delivering them back to peer nodes within a block.

![Empty Fabric Environment](../../../../../assets/docs.kaleido.io/baas/assets/images/fabric_add_a_node-d99ff6331d2281ad3766c9167a578772.png)

- Click the **CREATE NODE** button in the middle of the screen.
- The first action is to create an Orderer Node. Use the dropdown menu and choose the available membership that you wish to bind the node to.
- Supply a name for the Orderer Node (e.g. `Orderer 1`) and click **NEXT**.

![Orderer Name](../../../../../assets/docs.kaleido.io/baas/assets/images/orderer_name_membership-817982470302bfa6e1b1dd512bf689a8.png)

- The subsequent step is to create a Certificate Authority associated with the same membership that is bound to your Orderer Node. For ease of use we highly recommend using the default setting of "Self-Signed." Feel free to optionally alter the CA's name, and then click **NEXT**.

![CA Name](../../../../../assets/docs.kaleido.io/baas/assets/images/ca_name-8dbb576dcc358428a8db37654fd5aa0a.png)

- Click **NEXT** to skip the cloud integrations panel. These are unavailable on the Starter Plan and are out of scope for this tutorial. Refer to the [Manage Plan](../../plans/index.md#managing-your-plan) section of the docs if you wish to upgrade your subscription and subsequently apply cloud integrations.
- Leave the default configuration of "Small" on the final panel, and then click **FINISH** to deploy the Orderer Node and CA.

![Small Orderer](../../../../../assets/docs.kaleido.io/baas/assets/images/small_orderer-ada46026ffa32acb145a32038ba99f98.png)

- Wait for the CA and Orderer Node to transition to a "Started" state. This usually takes ~60 seconds.
- Once both runtimes are started you can proceed to create your Peer Node. Click the **CREATE NEW** button within the "Peer Node" tile.

![Add Peer](../../../../../assets/docs.kaleido.io/baas/assets/images/add_peer-97f0fffabaac96e0013b4592e4b0198b.png)

- Provide a name for the peer and associate it with the same membership that is bound to the CA and Orderer. Click **NEXT**.
- The existing CA will be automatically inherited as the membership services provider. Click **NEXT**.
- Click **NEXT** to skip the cloud integrations page and then click **FINISH** to deploy the peer node.
- A functioning environment should show at least one Certificate Authority, Orderer Node and Peer Node all in a "started" state.

![Live Fabric](../../../../../assets/docs.kaleido.io/baas/assets/images/live_fabric-cd4cce47ec55f79c5e0697e2a8331bb2.png)

### A word on the default-channel[​](./index.md#a-word-on-the-default-channel "Direct link to A word on the default-channel")

Behind the scenes Kaleido automates the membership service provider (MSP) orchestration for both your Orderer and Peer nodes and leaves you with a fully bootstrapped channel - `default-channel` - that is ready to use.

> NOTE: The autogenerated `default-channel` contains the System membership (bound to the system monitor node & used for the easy automation of adding new peers and orderers), along with the memberships of any peer nodes that you have added to the channel.

Let's look a bit more closely at two important channel policies for the `default-channel`:

- Chaincode Lifecycle Endorsement - `ANY`
- Chaincode Endorsement - `ANY`

The Chaincode Lifecycle Endorsement policy of `ANY` means that we only need a single member to approve and commit chaincode packages. The System Monitor does that heavy lifting for us and this means that we are able to deploy chaincodes with only a single endorsement signature.

Similarly, the Chaincode Endorsement policy of `ANY` means that we only need a single endorsement signature from one of our peer nodes in order for the invocation to succeed. As such, the `default-channel` with a single CA, Orderer Node and Peer Node is an out-of-the-box ready to use channel.

### Creating new channels[​](./index.md#creating-new-channels "Direct link to Creating new channels")

Should you want a custom channel with specific memberships or potentially without the System membership, the platform provides a click button simple experience for all things related to channel management.

![Add Channel](../../../../../assets/docs.kaleido.io/baas/assets/images/add_channel-4b19687fff79b1081fe815924be01883.png)

- Select the **CHANNELS** tab in the lefthand environment navigation.
- Click the **ADD CHANNEL** button in the upper right portion of the screen
- Supply a name for the channel (e.g. `channel1`) and select one of your available memberships. Click **NEXT**.
- Lastly, choose which, if any, additional memberships you would like to be present on the channel. Note that memberships can be easily added and removed after the fact thanks to the underlying automation.

The **CHANNELS** page will display a list of all channels in your Kaleido environment. Simply click on a channel name to perform any necessary admin operations (e.g. adding/removing members).

![Channels Listed](../../../../../assets/docs.kaleido.io/baas/assets/images/channels_listed-02ed66f6d5ed2b17d0f472918b341fb8.png)

Now it's time to move on to the fun stuff. Deploying chaincodes, interacting with the Certificate Authority and sending transactions into the network. Hop over to the final section of this tutorial to continue.
