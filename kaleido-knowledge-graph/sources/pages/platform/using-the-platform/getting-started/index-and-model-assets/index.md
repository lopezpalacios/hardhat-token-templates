---
title: "Index contract activity and model the asset"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/index-and-model-assets
scraped_at: 2026-07-23T15:54:28.947Z
---

# Index contract activity and model the asset

With the ERC-20 contract deployed and tokens minted, the final step wires up the indexing pipeline so that on-chain transfer events flow into the Digital Assets layer and are queryable as a structured data model.

This requires three things: an indexer workflow that processes ERC-20 `Transfer` events, an event stream that triggers the workflow whenever the contract emits one, and an asset definition in Digital Assets that ties the contract to that data model.

## Deploy the indexer workflow[​](./index.md#deploy-the-indexer-workflow "Direct link to Deploy the indexer workflow")

The indexer workflow receives transfer events from the event stream and writes them into the Digital Assets data model. A single workflow handles all ERC-20 tokens in the environment, you only need to deploy it once.

Navigate to the environment home and click the **→** icon in the top right to open the services list. Click on the **Workflow engine** service row, then select **Workflows** and click **Create workflow**. Switch to the **YAML** editor and paste the following:

```
name: erc20-indexerversion: v1versionDescription: Example workflow for indexing an erc20 tokenoperations:  - description: Index ERC-20 transfers    name: index    type: asynchronous    stage: update-datamodel    sequenceMap:      jsonata: state.input.address    inputSchema: {}stages:  - description: Indexes the ERC-20 token deployed into the Asset Manager data model    name: update-datamodel    handler: datamodel    type: pending    inputMap:      jsonata: |          (            $event := state.input.data.decodedEvents[0];            $protocolId :=state.input.data.transactionHash & "-" & $event.logIndex;            {              "action": "bulkUpdate",              "nextStage": "complete",              "failureStage": "failed",              "outputPath": "/update-info",              "bulkUpdate": {                "activities": [{                    "updateType": "create_or_ignore",                    "name": "erc20_" & $event.address                }],                "assets": [{                    "updateType": "create_or_ignore",                    "name": "erc20_" & $event.address                }],                "addresses": [{                      "updateType": "create_or_ignore",                      "address": $event.address,                      "contract": true                  },                  {                      "updateType": "create_or_ignore",                      "address": $event.data.from                  },                  {                      "updateType": "create_or_ignore",                      "address": $event.data.to                }],                "events": [{                    "updateType": "create_or_replace",                    "name": "transfer-" & $protocolId,                    "activity": "erc20_" & $event.address,                    "parent": {                        "type": "pool",                        "ref": $event.address & "/erc20"                    },                    "info": {                        "address": $event.address,                        "blockNumber": state.input.data.block.number,                        "protocolId": $protocolId,                        "transactionHash": state.input.data.transactionHash,                        "from": $event.data.from,                        "to": $event.data.to,                        "amount": $event.data.value                    }                }],                "pools": [{                    "updateType": "create_or_ignore",                    "address": $event.address,                    "name": "erc20",                    "standard": "ERC-20",                    "asset": "erc20_" & $event.address                }],                "transfers": [{                    "updateType": "create_or_replace",                    "protocolId": $protocolId,                    "from": $event.data.from,                    "to": $event.data.to,                    "amount": $event.data.value,                    "transactionHash": state.input.data.transactionHash,                    "parent": {                        "type": "pool",                        "ref": $event.address & "/erc20"                    },                    "info": {                        "blockNumber": state.input.data.block.number                    }                }]              }            }          )  - name: complete    type: success  - name: failed    type: failurehandlerBindings:  datamodel:    provider: <replace with asset manager provider name>    providerHandler: datamodel
```

Replace `<replace with asset manager provider name>` with the provider name for your asset manager. To find it, navigate to **Workflow engine → Providers** and select the provider listed for your Asset Manager service. To verify you have the correct one, click into the provider and you should see a **Transaction handler** called `datamodel`. Copy the **Provider name** from that page. It matches your asset manager service ID with `:` replaced by `-`.

Click **Create**.

## Create an event stream[​](./index.md#create-an-event-stream "Direct link to Create an event stream")

This event stream will listen for `Transfer` events emitted by the ERC-20 contract and forward them to the indexer workflow on each occurrence.

Navigate again to your **Workflow engine** and click **Streams**, then **Create stream**. Select **Instantiate a stream from a stream factory**, click **Select**, and choose the stream factory you created alongside the connector API. Give the stream a name such as `trigger-erc20-indexer`.

Expand **Event source**, open the **Event signatures** dropdown, and select `Transfer(address,address,uint256)`. In **From block** paste in the block number from the deployment transaction, which was copied as part of stage 2 of this getting started guide. This will ensure the stream begins listening at the appropriate block for efficiency.

Expand **Event processor**, select **Transaction Dispatch** and select the **Workflow** created in hte previous step called `erc20-indexer`. set **Operation** to `index`.

Click **Create** to start the stream. It will begin forwarding transfer events to the workflow immediately.

## Define the asset in Digital Assets[​](./index.md#define-the-asset-in-digital-assets "Direct link to Define the asset in Digital Assets")

With the indexer running, register the ERC-20 contract as an asset in the Digital Assets layer so its balances and transfer history are queryable.

Navigate to the **Digital Assets** stack. You should notice a number of **Recent updates** showing up which indicate the stream and indexer are working properly.

From the left navigation click Assets. You will see an asset already created, named erc20_your contract address. This name was generated automatically by the indexer when it processed the mint transaction from the previous step.

> Note on asset naming: In a typical asset issuance workflow, an asset is created in the asset manager upfront, with a chosen name, collection, and metadata, before any on-chain transactions occur. Here we are demonstrating a basic indexing pattern where the contract is already deployed and the asset context is applied after the fact. The auto-generated name is a starting point you can update at any time.

To apply your own context, click Edit on the asset page. From here you can update the **name**, associate the asset with a **collection**, add structured **info**, and apply **labels**.

Click into **Pools** and select the **erc20** pool to see the platform tracking balances across all accounts that have interacted with the contract. The mint from the previous step should already be reflected here.

> For more details on the data model of the Asset Manager and the other tools found in this Digital Assets product layer, review the [Digital Assets documentation](../../../digital-assets/overview/index.md).

The asset is now registered and the indexer will continue to route all future transfer events from the contract into its data model.

You have completed the getting started guide. The ERC-20 contract is deployed, tokens are minted, and on-chain transfer activity is indexed and modeled in Digital Assets.
