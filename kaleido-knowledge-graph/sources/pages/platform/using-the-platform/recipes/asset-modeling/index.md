---
title: "ERC20 asset modeling for use with custody features"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/asset-modeling
scraped_at: 2026-07-23T15:54:34.345Z
---

# ERC20 asset modeling for use with custody features

Define an asset model so that business users can perform operations and queries on the asset, and associated accounts.

[![asset model](../../../../../assets/docs.kaleido.io/platform/assets/images/asset-model-b671a4e5ca71eeaa84b3399d274204b4.png)](https://docs.kaleido.io/platform/assets/files/asset-model-b671a4e5ca71eeaa84b3399d274204b4.png/)

- Define how chain state of the asset is recorded in the off-chain persistence layer
- Map the operations of the asset to the common wallet manager operations

<details>
<summary>Good for</summary>

- Providing a common interface to operate on and query different types of assets
- Enabling assets to be accessed from the Business Operations Center experience
- Integrating assets with omnibus wallets

</details>

<details>
<summary>Works well with</summary>

- Connectors
- Key manager
- Asset indexing
- Wallet manager
- Omnibus wallets

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Asset indexing
- Asset management
- Connector middleware
- ERC-20 smart contract deployed

</details>

<details>
<summary>Consider alternatives if</summary>

- If the asset is not ERC20, the specific configuration of the indexer and structure of the data model in this recipe will not be appropriate

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Use an asset manager as an off-chain record of the onchain state of the ERC20 asset
- Use an indexer workflow to update the asset manager data model
- Use a connector event stream to trigger the indexer workflow whenever a transfer event is emitted by an ERC20 contract

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

The asset model is defined in the wallet manager as the `config` for an `asset`. This describes:

- which structures in asset manager should be initialized when the asset is created
- how to query transfers history pertaining to this asset
- how to perform transfer operations against the onchain contract for that asset

This config is closely related to the asset indexer. The asset config tells wallet manager what structure to expect in the asset manager data model and the indexer populates that same data structure when transfer events are emitted from the asset's smart contract.

> **Note:** If you followed the getting started guide, you will have created an ERC20 indexer. That guide uses FireFly 1.x Web3 Middleware stack to trigger the indexer. In this recipe, it assumed the FireFly v2 connectors are being used for submitting transfers to the asset contract and therefore we will also use the FireFly v2 connectors, and the workflow engine service for the indexing leg. While this is not essential and it would be possible to have FireFly 1.x Web3 Middleware performing the event listening in the same environment as a FireFly v2 connectors stack orchestrating the transaction submission, in this recipe we will use FireFly v2 connectors and workflow engine for both the submission and the indexing legs.

#### Pre-requisites

This recipe utilizes an EVM-based connector with an API for an ERC-20 based smart contract. You must have:

- Created and configured an EVM connector
- A build exists in the contract manager for an ERC20 smart contract. The instructions in this recipe have been tested with a contract generated in the contract manager with the following options
- Source of smart contract: Generate a new smart contract
- Contract Type: Fungible: ERC-20
- OpenZeppelin contract version: v5
- Name: DemoToken
- Symbol: TKN
- Premint: 0
- Mintable: yes
- Ownable: yes
- A keystore backed by an HD wallet has been created with keys for deployment, administration of the contract, and a holder of the initial supply tokens.
- A wallet defined in the wallet manager service that corresponds to the key that you have nominated to be the holder of the initial supply of tokens.

> **Note:** This recipe assumes that the smart contract has been generated following the steps above, or that it has the same constructor parameters. If you are using an alternative smart contract, please ensure that the smart contract is ownable and mintable.

## Usage[​](./index.md#usage "Direct link to Usage")

This recipe describes a simple scenario where a single asset is issued as an ERC20 contract and services are configured on Kaleido Digital Assets to be able to perform transfers of that asset, maintain an off chain index of balances and balance history and visualize that index in the Business Operations Center UX.

### Step 1: Create an API to interact with the smart contract[​](./index.md#step-1-create-an-api-to-interact-with-the-smart-contract "Direct link to Step 1: Create an API to interact with the smart contract")

- Navigate to the Web3 Middleware connector stack
- In the left navigation menu, select APIs
- Click "Create API"
- Select "Custom API"
- Chose "Select a smart contract build from the smart contract manager"
- Select your smart contract manager service from the drop down
- Click "Select" and navigate to the build for your smart contract and click "Select"
- Select "query" and "submission" from the "Connector flows" drop down
- Select "Create a custom stream factory for this API" and give the stream factory a name e.g. "erc_20_sample_stream_factory"
- Type a name for your API e.g. "erc_20_example"
- Click "Create"

### Step 2: [Optional] Use the API to deploy an instance of the smart contract and mint some initial supply[​](./index.md#step-2-optional-use-the-api-to-deploy-an-instance-of-the-smart-contract-and-mint-some-initial-supply "Direct link to Step 2: [Optional] Use the API to deploy an instance of the smart contract and mint some initial supply")

You may already have an instance of the contract deployed and can therefore omit this step.

If you are starting from scratch, then you will need to complete this step.

- Navigate to the Web3 Middleware connector stack
- In the left navigation menu, select APIs
- Select the API that you created in step 1
- In the "Operations" section, expand the "Deploy" section
- Click the link for `POST /deploy/constructor` to open the operation in Swagger UI
- Click "Try it out"
- Enter the following body and replace the values as indicated

```
{  "input": {    "input": {      "initialOwner": "<replace with owner address>"    },    "key": "<replace with deployer key>"  }}
```

- `<replace with owner address>`: This is the `0x` address that will be granted ownership of the smart contract. Ensure this corresponds to a key that is your key manager service because you will use this key to sign `mint` transactions to generate an initial supply. This must be the `0x` address (`Public identifier` from key manager )
- `<replace with deployer key>`: This is the key that will be used to sign the deploy transaction. This can either be the `0x` address (`Public identifier` from key manager ) or the key URL ( e.g. `kld:///keystore/deployer/key/key0`)
- Click "Execute"
- You should see a `202` status code and a response body containing a `id` field and a `position` field.
- Navigate to the EVM connector
- In the left navigation menu, select "Transactions"
- You should see an entry in the table with `Operation` = `deploy` and `ID` that matches the output of the deploy API call.
- Observe that the `Status` goes to `Succeeded`
- Click on that row
- Take a note of the `Contract address`
- Go back to the OpenAPI UI for the customer API that you generated in Step 1
- Expand the `POST /submit/submit.mint` twistie
- Click "Try it out"
- Enter the following body and replace the values as indicated

```
{  "input": {    "input": {      "amount": "1000000000000000000000000",      "to": "<replace with initial holder address>"    },    "key": "<replace with contract owner address>",    "to": "<replace with contract  address>"  }}
```

NOTE: given we are using the contract generated by OpenZeppelin, the number of decimals is 18 so the above `amount` `1000000000000000000000000` is actually `1000000.000000000000000000`

- `<replace with initial holder address>`: This is the `0x` address of the account that you intend to receive the newly minted supply of tokens. This should correspond to a wallet defined in your wallet manager so that you can subsequently initiate transfers from this account from the wallet manager UX.
- `<replace with contract owner address>`: This is either the the `0x` address or the key URI corresponding to the address that you specified on the deploy as the contract owner.
- `<replace with contract  address>`: This is the address of the contract that you noted from the output from the deploy transaction ( i.e. from EVM connector -> Transactions -> select the `deploy` transaction -> `Contract address`)
- Click "Execute"
- You should see a `202` status code and a response body containing a `id` field and a `position` field.
- Navigate to the EVM connector
- In the left navigation menu, select "Transactions"
- You should see an entry in the table with `Operation` = `submit.mint` and `ID` that matches the output of the API call.
- Observe that the `Status` goes to `Succeeded`

### Step 3: Deploy an indexer workflow[​](./index.md#step-3-deploy-an-indexer-workflow "Direct link to Step 3: Deploy an indexer workflow")

> **Note:** This is an essential step of this recipe. However, if you subsequently repeat this recipe for another ERC20 asset, there is no need to deploy the indexer workflow again. A single deployment of the indexer workflow can be used to index all ERC20 tokens in this environment.

- Navigate to the environment home
- Click the `->` right pointing arrow at the top right of the screen
- Click "Services" in the left navigation menu
- Click on the row for workflow engine. You may need to move to a later page as only 10 services are displayed per page by default.
- Click "Workflows"
- Click "Create workflow"
- Switch to "YAML" and paste the following

```
name: erc20-indexerversion: v1versionDescription: Example workflow for indexing an erc20 tokenoperations:  - description: Index ERC-20 transfers    name: index    type: asynchronous    stage: update-datamodel    sequenceMap:      jsonata: state.input.address    inputSchema: {}stages:  - description: Indexes the ERC-20 token deployed into the Asset Manager data model    name: update-datamodel    handler: datamodel    type: pending    inputMap:      jsonata: |          (            $event := state.input.data.decodedEvents[0];            $protocolId :=state.input.data.transactionHash & "-" & $event.logIndex;            {              "action": "bulkUpdate",              "nextStage": "complete",              "failureStage": "failed",              "outputPath": "/update-info",              "bulkUpdate": {                "activities": [{                    "updateType": "create_or_ignore",                    "name": "erc20_" & $event.address                }],                "assets": [{                    "updateType": "create_or_ignore",                    "name": "erc20_" & $event.address                }],                "addresses": [{                      "updateType": "create_or_ignore",                      "address": $event.address,                      "contract": true                  },                  {                      "updateType": "create_or_ignore",                      "address": $event.data.from                  },                  {                      "updateType": "create_or_ignore",                      "address": $event.data.to                }],                "events": [{                    "updateType": "create_or_replace",                    "name": "transfer-" & $protocolId,                    "activity": "erc20_" & $event.address,                    "parent": {                        "type": "pool",                        "ref": $event.address & "/erc20"                    },                    "info": {                        "address": $event.address,                        "blockNumber": state.input.data.block.number,                        "protocolId": $protocolId,                        "transactionHash": state.input.data.transactionHash,                        "from": $event.data.from,                        "to": $event.data.to,                        "amount": $event.data.value                    }                }],                "pools": [{                    "updateType": "create_or_ignore",                    "address": $event.address,                    "name": "erc20",                    "standard": "ERC-20",                    "asset": "erc20_" & $event.address                }],                "transfers": [{                    "updateType": "create_or_replace",                    "protocolId": $protocolId,                    "from": $event.data.from,                    "to": $event.data.to,                    "amount": $event.data.value,                    "transactionHash": state.input.data.transactionHash,                    "parent": {                        "type": "pool",                        "ref": $event.address & "/erc20"                    },                    "info": {                        "blockNumber": state.input.data.block.number                    }                }]              }            }          )  - name: complete    type: success  - name: failed    type: failurehandlerBindings:  datamodel:    provider: <replace with asset manager provider name>    providerHandler: datamodel
```

- `<replace with asset manager provider name>`: To get this value, from the workflow engine service, navigate to "Providers" and click on each provider in the table until you see one that includes `Transaction Handler: datamodel`. Copy the "Provider name" from that page. This should be the same as the asset manager service id with `:` replaced with `-`.
- Click "Create"

### Step 4: Create an event stream to trigger the indexer workflow[​](./index.md#step-4-create-an-event-stream-to-trigger-the-indexer-workflow "Direct link to Step 4: Create an event stream to trigger the indexer workflow")

- Navigate to the environment home
- Click the `->` right pointing arrow at the top right of the screen
- Find the "Workflow engine" tile and click "Streams"
- Click "Create stream"
- Choose "Instantiate a stream from a stream factory"
- Click "Select" and choose the stream factory created in step 1 earlier
- Give the stream a name e.g. "trigger-erc20-indexer"
- Expand the "Event source" section
- Find the "Event signatures" dropdown and select "Transfer(address,address,uint256)" to listen for transfer events
- Expand the "Eent processor" section
- In "Workflow" choose the indexer workflow created in step 3
- In "Operation" choose "index"
- Click "Create" to create and start the stream

### Step 5: Define the asset in Digital Assets[​](./index.md#step-5-define-the-asset-in-digital-assets "Direct link to Step 5: Define the asset in Digital Assets")

- Navigate to Digital Assets: custody stack
- From the left navigation menu, click "Assets"
- Click "Add asset"
- Enter a name for the asset
- Optionally provide a description
- Enter the symbol for the asset.
- Accept the default value of `eth_address` for "Account identifier type"
- In the "Data model configuration" drop down, accept the default of "ERC20 asset"
- In the "Connector service" drop down, select the connector service where you created the custom API on step 1
- In the "Connector API" drop down, select the API that you created in step 1
- In ProtocolID, provide the contract address that you noted from step 2
- In Decimals, specify 18
- Optionally provide colors and/or images for styling
- Click Add

### Step 6: Create wallets and connect them to the asset[​](./index.md#step-6-create-wallets-and-connect-them-to-the-asset "Direct link to Step 6: Create wallets and connect them to the asset")

> **Note:** If you already have a wallet, the asset can be associated with it. To do this, click into the wallet, go to "Accounts" in the left navigation, and click "Connect account". Otherwise follow the steps below to create a new wallet.

- Navigate to Digital Assets: custody stack
- From the left navigation menu, click "Wallets"
- Click "Add wallet"
- Select "A wallet associated with a key in a key management service
- Enter a name for the wallet
- Select the keystore which contains the key which corresponds to the address you specified for "initial holder address" in step 2
- Select the key which corresponds to the address you specified for "initial holder address" in step 2
- Select the asset which was created in step 5
- Optionally provide an icon for the wallet
- Repeat this process and associate at least one more wallet with the asset

### Step 7: Perform a transfer[​](./index.md#step-7-perform-a-transfer "Direct link to Step 7: Perform a transfer")

- In Digital Assets: custody stack, navigate to the account for the initial holder that you added in step 6
- You should see that it has an initial balance of `1000000 TKN (1000000000000000000000000)`
- Click the "Transfer" button
- In "Destination wallet", select one of the other wallets that you connected in step 6
- Specify an amount of 100
- Click "Transfer"
- You should see the transfer status change to "Succeeded"
- Navigate to the asset and click "Accounts" in the left navigation menu
- You should see that the initial holder account balance has changed to `999900` and the other wallet now has a balance of `100`
