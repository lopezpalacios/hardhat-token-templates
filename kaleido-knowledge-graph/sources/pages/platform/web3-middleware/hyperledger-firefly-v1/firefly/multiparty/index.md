---
title: "FireFly multi-party namespaces"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/multiparty
scraped_at: 2026-07-23T15:55:37.192Z
---

# FireFly multi-party namespaces

To get started with creating a multiparty FireFly namespace you need several services and resources first. In this guide we cover how you can add those service, resources and finally create a multiparty and test it by sending a a private message between members:

- [Blockchain](./index.md#blockchain-using-besu)
- [EVM Gateway](./index.md#evm-gateway)
- [Key Manager](./index.md#key-manager)
- [Transaction Manager](./index.md#transaction-manager)
- Deploy Contract
- [Smart Contract Manager](./index.md#smart-contract-manager)
- [Import the FireFly contract](./index.md#import-the-firefly-contract)
- [Deploy the FireFly contract](./index.md#deploy-the-firefly-contract)
- [Private Data Manager](./index.md#private-data-manager)
- [IPFS](./index.md#ipfs-service)
- Multi-party Network
- [Keystores for each member](./index.md#keystores-for-each-namespace)
- [FireFly namespaces to be members](./index.md#firefly-namespaces-in-the-multi-party-network)
- [Register FireFly nodes/orgs in the networks](./index.md#register-firefly-nodeorg-in-the-network)
- [Test private messages between members](./index.md#send-a-private-message-and-test-the-multi-party-network)

> ***NOTE***: At any point, you can click on the Kaleido logo on top left to go back to the main page of the Kaleido platform.

## Blockchain using Besu[​](./index.md#blockchain-using-besu "Direct link to Blockchain using Besu")

To create a Besu Node, click on the "Hyperledger Besu Node" tile. The creation wizard will ask you to enter a name for your node, and create (or select an existing) Besu network during the process. Click on "Add new Besu Network":

![Create Besu Node](../../../../../../assets/docs.kaleido.io/platform/assets/images/besu-chain-1-24de8b35bd1efb0cc8fcebc55ee07a1f.png)

This will take you to a different wizard allowing you to make a Besu Network. Set a name and chain id to proceed:

![Create Besu Network](../../../../../../assets/docs.kaleido.io/platform/assets/images/besu-chain-2-5fa740ef411cd9bdebb4f518d31d85d5.png)

Once you click on create, you will be taken back to the Besu Node wizard allowing you to complete creating your Besu node. Select the Besu Network that you just created and use "active" mode:

![Create Besu Node, returned after making a network](../../../../../../assets/docs.kaleido.io/platform/assets/images/besu-chain-3-19435312c2ad1da4f52948a1bf45f10d.png)

## EVM Gateway[​](./index.md#evm-gateway "Direct link to EVM Gateway")

To manage access to the blockchain you created in the previous step, you should add an EVM Gateway service. This will help you easily connect other services to the blockchain by selecting this EVM Gateway.

To create an EVM Gateway select "Add service" on the main page of the Kaleido platform and choose "EVM Gateway", then you can set a name for it and connect it to the blockchain you created in the previous section:

![Create EVM Gateway](../../../../../../assets/docs.kaleido.io/platform/assets/images/create-evm-gw-f45a9c33671381e73c8684696cd80e9f.png)

## Key Manager[​](./index.md#key-manager "Direct link to Key Manager")

Key manager services are used to add keystores and keys. In a key manager service you can click on "Add keystore" and select a keystore type. In this case we want to create a "Kaleido HD Wallet"

Provide the keystore with a name, for example `ns1-keystore` and click on "Add" button:

Finally you need to add a key to your keystore to use it later in this guide. Click on the keystore you created and you will be taken to a dashboard showing all the keys you have added to your keystore:

Click on "Add key", give the key a name and select "Add". We call it `ns1-keystore-key` but you can choose a more appropriate name.

Once the key has been added, you should see it in the keystore dashboard.

## Transaction Manager[​](./index.md#transaction-manager "Direct link to Transaction Manager")

Transaction Manager is a service that allows you to connect to public or private blockchains using a RPC URL, allows you to create and deploy contracts and more. From the home page of the Kaleido platform, select "Add service" and choose "Transaction Manager". Give it a name (in this case we call it "tx-manager-svc"), set optimization settings, and for Key manager select the key manager that we created in previous section:

![transaction manager 1](../../../../../../assets/docs.kaleido.io/platform/assets/images/tx-manager-create-1-9b4c9f92a03b4edc7b527120bc3f727b.png)

The only other required fields are for confguring how the transaction manager can connect to your chain. You can either input your JSON RPC URL and credentials or select the EVM Gateway that we created in the previous sections:

![transaction manager 2](../../../../../../assets/docs.kaleido.io/platform/assets/images/tx-manager-create-2-7f35d974322106b6e0e4558a62025c57.png)

Finally click on "Create" and after a few seconds you will be redirected to your new transaction manager:

![transaction manager created](../../../../../../assets/docs.kaleido.io/platform/assets/images/tx-manager-create-3-14ff96ede801a9901419ec84ab44697c.png)

## Smart Contract Manager[​](./index.md#smart-contract-manager "Direct link to Smart Contract Manager")

To create a contract manager select "Add service" on the main page of the Kaleido platform and choose "Smart Contract Manager". This will take you to the contract manager creation wizard. Give it a name, "cm-svc" and click on "Create":

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-4eec049fe9097c651fae0c0708709f73.png)

After a few seconds you are redirected to the dashboard showing your contract manager.

## Import the FireFly contract[​](./index.md#import-the-firefly-contract "Direct link to Import the FireFly contract")

Go to "Builds" in the left sidebar, and then click "Create build" button on top right. This page allows you to create a build for a smart contract, by either writing the contract right on the page, or by specifying an ABI and compiled contract bytecode (this is what we will be doing in this guide).

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-1-a65a87308e2d8c8bc38c2b7b73b71d47.png)

Choose "Import solidity files from GitHub" option and import [this contract URL](https://github.com/hyperledger/firefly/blob/854df6c3e08dac98deaddb861e60ee78d7340b17/smart_contracts/ethereum/solidity_firefly/contracts/Firefly.sol):

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-2-13f29f46d2ebfa3fc1c892e6cf00624f.png)

To build a smart contract you can set a custom name, but in this guide we will leave it at the auto-generated build name. Finally, we will add a new path, "contract" and create the build:

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-4-06180a366b5bdcf2784ec271596c5a84.png)

## Deploy the FireFly contract[​](./index.md#deploy-the-firefly-contract "Direct link to Deploy the FireFly contract")

As the final step in this section you actually deploy this smart contract build that we just created. Select the "contract" build and click on the rocket (🚀) icon next to the build to open deployment wizard:

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-5-d5a1d6531131f2c73c6f2b4b6f1c4a61.png)

Fill the form by selecting 'Deploy using a transaction manager' and selecting the service created above, keystore and keystore key to what we created in the previous sections and leave "Action name" to the auto-generated name. Click on "Deploy" to submit the deploy request:

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-6-cee085ef58c3cbd2962a11133c9ad9fb.png)

If everything was done correctly (and connection to the blockchain was correctly configured), you should see a success status after a few seconds:

![Create the contract manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/cm-create-build-7-a34371c60ed7e837e993cdb8ecb81beb.png)

## Private Data Manager[​](./index.md#private-data-manager "Direct link to Private Data Manager")

To transfer data / messages between the parties in a multi-party netwrok, you should create a private data manager. To create a data manager select "Add service" on the main page of the Kaleido platform and choose "Private data manager". The Kaleido platform supports three types of private data exchanges, which you can choose from. For simplicity we will use HTTPS mTLS in this guide but you may choose other types from the dropdown according to your needs.

Set a name for the data manager, "dm-svc" and for the data exchange type select "HTTPS: Point-to-point transfer of data with mutual TLS" and click on continue:

![Create the data manager](../../../../../../assets/docs.kaleido.io/platform/assets/images/dm-create-1-671188c5e9c0adb8221480afda8dab0f.png)

## IPFS Service[​](./index.md#ipfs-service "Direct link to IPFS Service")

The last piece we need for a functional multi-party network and sending messages between members, is an IPFS network. Specifically, you need and IPFS network with the same number of nodes as your multi-party members.

To create an IPFS node select "Add service" on the main page of the Kaleido platform and choose "IPFS Node". Set a name for your node ("ipfs-node1"), Then proceed to create an "IPFS Network" by clicking on the "Network" dropdown.

![create IPFS node](../../../../../../assets/docs.kaleido.io/platform/assets/images/ipfs-1-508102bea7a7456e6d3207fdd068e646.png)

The "network" dropdown will take you to a new wizard shown below. Set a name for your IPFS network ("ipfs-net") and generate a swarm key (a random 32 bytes, for this guide you can use `24bf08ae02688af20c7e4b20ce5c0de04481fa0bf680adf35f123d43b17c4b31`). Then click on create to make this network:

![create IPFS network](../../../../../../assets/docs.kaleido.io/platform/assets/images/ipfs-2-ac20ef70b1e7606b460f600190bd8060.png)

Finally, you will be taken back to the IPFS node creation wizard to finish creating the first node. Now you can select the IPFS network that you created above and click on create:

![back to IPFS network node](../../../../../../assets/docs.kaleido.io/platform/assets/images/ipfs-3-9dd4d16efb2372b159f5537caf42a475.png)

Repeat steps above to create ("ipfs-node2") that's *in the same IFPS network* (You need a node per each member in your multi-party network).

---

## Creating the FireFly Namespaces as Parties of this Multi-party Network[​](./index.md#creating-the-firefly-namespaces-as-parties-of-this-multi-party-network "Direct link to Creating the FireFly Namespaces as Parties of this Multi-party Network")

### Keystores for each Namespace[​](./index.md#keystores-for-each-namespace "Direct link to Keystores for each Namespace")

We are going to create this network with two members and for each one we will need a new HD-Wallet. Use the instructions in [Key Manager section above](./index.md#key-manager) to create two keystores and keys with the names below in the same key manager:

- `ns2-keystore` > `ns2-keystore-key`
- `ns3-keystore` > `ns3-keystore-key`

### FireFly Namespaces in the Multi-party Network[​](./index.md#firefly-namespaces-in-the-multi-party-network "Direct link to FireFly Namespaces in the Multi-party Network")

Now that you have all the required services created, you can proceed to create the multi-party network. As mentioned earlier in this guide, we will be creating two members for this multi-party network.

Let's start by creating the first FireFly namespace. Select "Add service" on the main page of the Kaleido platform and choose "Hyperledger FireFly". In the namespace creation wizard, call it `ff-ns2`, select the transaction manager service and private data manager that we added in previous sections, and use the `ns2-keystore` and `ns2-keystore-key` for signing configuration.

![Create first member of the network](../../../../../../assets/docs.kaleido.io/platform/assets/images/multiparty-ns2-1-bcc4f3799165372b1a12aeed456f3ab5.png)

You also need to select one of the IPFS nodes in for each namespace. You can use your own external IPFS nodes, or you can bind this to IPFS nodes we created in previous sections by selecting from the dropdown selector:

![Create first member of the network](../../../../../../assets/docs.kaleido.io/platform/assets/images/multiparty-ns2-2-00db2e29064aa56abe66e5f96bd1ac79.png)

For this namespace you should enable Multiparty option, give the current organization a name (`ns2org`), set a name for the network (`mynet`) and set the contract address and block number to corresponding values from the contract you deployed earlier.

![Create first member of the network](../../../../../../assets/docs.kaleido.io/platform/assets/images/multiparty-ns2-3-1ff3a6576d16b46d29e7bd5f50fa1335.png)

> ***NOTE***: You can find the contract address and block number in the contract manager service. Go to actions (left side-bar) > select the deploy action you triggered earlier > "Address" and "block" are towards the end of the output: ![Find contract address](../../../../../../assets/docs.kaleido.io/platform/assets/images/contract-address-a19004f3f09de51d8d14c6a87299aeac.png)

Follow the steps above once again to create, `ff-ns3` namespace with `ns3org` organization in the same `mynet` network.

> ***NOTE***: the organization name and network name you choose MUST be all lowercase and not include a `-` in it.

### Register FireFly node/org in the Network[​](./index.md#register-firefly-nodeorg-in-the-network "Direct link to Register FireFly node/org in the Network")

Once you have the multi-party network members created, the final step is to instruct FireFly namespaces to register their nodes and organizations in the network. You can do this using the UI *or* API.

#### Register using UI[​](./index.md#register-using-ui "Direct link to Register using UI")

From the main page of the Kaleido platform select the FireFly namespace you created (`ff-ns2`) and click on the "Register" button that appears on top right of the screen:

![Register firefly namespace](../../../../../../assets/docs.kaleido.io/platform/assets/images/register-ff-namespace-mpn-4e0e7e306dd3645ab65b1c86f6850eb0.png)

Repeat this step for `ff-ns3`.

#### Register using API[​](./index.md#register-using-api "Direct link to Register using API")

From the main page of the Kaleido platform select the FireFly namespace you created (`ff-ns2`) > in the left side-bar select "Configuration" > click on "OpenAPI UI" link.

In the OpenAPI interface, you need to make a call to the following end-points with a an empty body (`{}`):

- `POST`: `/network/organizations/self`
- `POST`: `/network/nodes/self`

> ***NOTE***: Make sure to register them in the order shown above.

Repeat this step for `ff-ns3`.

> ***NOTE***: You can optionally set `confirm=false` when sending the OpenAPI request to run it asynchronously if you experience timeouts. Then you can monitor progress in your namespace > off-chain (in left side-bar) > messages. Even when `confirm=true` is set and if you experience timeout, it's still best to check messages as they might have eventually succeeded: ![identity claim messages](../../../../../../assets/docs.kaleido.io/platform/assets/images/identity-claim-msg-dc7386b54b919e8c79d898cadd2dd91e.png)

### Send a Private Message and Test the Multi-party Network[​](./index.md#send-a-private-message-and-test-the-multi-party-network "Direct link to Send a Private Message and Test the Multi-party Network")

From the main page of the Kaleido platform select the FireFly namespace you created (`ff-ns3`) > in the left side-bar select "Configuration" > click on "OpenAPI UI" link. The OpenAPI Swagger UI URL will be `https://YOUR_INSTANCE/endpoint/YOUR_ENVIRONMENT_NAME/YOUR_FIREFLY_NS_NAME/rest/api/v1/index.html`.

In the OpenAPI UI, send a message to `ns2org` by sending a `POST` request to `/messages/private` with body:

```
{  "data": [    {      "value": "a string"    }  ],  "group": {    "members": [      {        "identity": "ns2org"      }    ]  }}
```

You can also change identity to `ns3org` to send a private message to yourself. If the multi-party set up is working correctly you should see a success message:

![send a private message using API](../../../../../../assets/docs.kaleido.io/platform/assets/images/ff-openapi-send-private-msg-d16a7b880bcd6366446c35e913fc1c5e.png)

To confirm received message in the UI, you can go to `ff-ns2` FireFly namespace in Kaleido platform, in the sidebar, open "Off-chain" > "Messages" and you should see a new message with "Private" type:

![seeing the offchain private message in firefly UI](../../../../../../assets/docs.kaleido.io/platform/assets/images/offchain-msg-in-ff-a197f8d02a767c2f3aad03b8c47f8672.png)
