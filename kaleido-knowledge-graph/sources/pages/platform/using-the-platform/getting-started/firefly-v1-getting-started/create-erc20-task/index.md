---
title: "Create the ERC-20 indexing task"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/firefly-v1-getting-started/create-erc20-task
scraped_at: 2026-07-23T16:09:33.696Z
---

# Create the ERC-20 indexing task

Indexing is the process of listening to blockchain events and using them to build a picture of on-chain activity by recording it in the asset manager data model.

The simplest way to begin indexing is by using [tasks](../../../../digital-assets/tokenization/automation/tasks/index.md). To create a new task in Digital Assets:

- Select **Tasks** from the **Automation** section of the navigation menu
- Click **Create task**

### Create indexer task

Name your task `indexer_erc20`, and click **Create** to be taken to the **Builder** page for the task.

For efficiency, we will build our task by using an existing sample. Switch to the **code** view of the builder by clicking the `<>` icon. Then copy the sample task below into the **Task and test inputs** code editor. Click **Save version** to save the task.

```
steps:  - name: naming    type: jsonata_template    options:      template: |-        {            "pool": "pool",            "poolQualified": input.blockchainEvent.info.address & "/pool",            "activity": "pool-" & input.blockchainEvent.info.address,            "protocolIdSafe": $replace(input.blockchainEvent.protocolId, "/", "_")        }    stopCondition: |-      $not(          input.blockchainEvent.info.signature = "Transfer(address,address,uint256)" and          $exists(input.blockchainEvent.output.value)      )  - name: transfer_upsert    type: data_model_update    dynamicOptions:      activities: |-        [{            "updateType": "create_or_ignore",            "name": steps.naming.data.activity        }]      addresses: |-        [          {            "updateType": "create_or_update",            "address": input.blockchainEvent.info.address,            "displayName": input.blockchainEvent.info.address,            "contract": true          },          {            "updateType": "create_or_update",            "address": input.blockchainEvent.output.from,            "displayName": input.blockchainEvent.output.from          },          {            "updateType": "create_or_update",            "address": input.blockchainEvent.output.to,            "displayName": input.blockchainEvent.output.to          }        ]      pools: |-        [{            "updateType": "create_or_ignore",            "address": input.blockchainEvent.info.address,            "name": steps.naming.data.pool,            "standard": "ERC-20",            "firefly": {              "namespace": input.blockchainEvent.namespace            }        }]      transfers: |-        [{            "updateType": "create_or_replace",            "protocolId": input.blockchainEvent.protocolId,            "from": input.blockchainEvent.output.from,            "to": input.blockchainEvent.output.to,            "amount": input.blockchainEvent.output.value,            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {                "type": "pool",                "ref": steps.naming.data.poolQualified            },            "firefly": {              "namespace": input.blockchainEvent.namespace            },            "info": {                "blockNumber": input.blockchainEvent.info.blockNumber            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "transfer-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {                "type": "pool",                "ref": steps.naming.data.poolQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash            }        }]  # Simple linkage to create an asset for every pool indexed  - name: link_asset    type: data_model_update    dynamicOptions:      assets: |-        [{            "updateType": "create_or_ignore",            "name": "pool_" & input.blockchainEvent.info.address        }]      pools: |-        [{            "updateType": "update_only",            "address": input.blockchainEvent.info.address,            "name": steps.naming.data.pool,            "asset": "pool_" & input.blockchainEvent.info.address        }]exampleInput: >-  {    "blockchainEvent": {      "namespace": "ff-besu",      "id": "8066fa84-50d7-407a-9c34-62e592f6ca30",      "info": {        "address": "0xc27a74561693737fc5b8e89963e6eb2d90a182ed",        "signature": "Transfer(address,address,uint256)",        "transactionHash": "0x6ac112aa0e78d66836dfb1e7ccdebe86e3281ddcb96051c12b5e106734d9b8fa"      },      "output": {        "to": "0x3ac19e1c35f1aa6994dac2ea32e405a898e00000",        "from": "0x0000000000000000000000000000000000000000",        "value": "1000000000000000000"      },      "protocolId": "000000000001/000000/000000"    }  }
```

### Understanding the task

This task has three steps:

- A **jsonata_template** step to parse the details of the blockchain event and format names for the objects to be created.
- A **data_model_update** step, which performs the primary purpose of the task - creating the objects in the data model.
- A separate **data_model_update** step that creates an asset linked to the pool. While these updates could also be combined with the previous step, they've been separated here for illustration purposes (more details below).

As noted above, the primary purpose of the `indexer_erc20` task is to interpret the blockchain event and create objects in the data model. These objects will be created in the data model only if they don't already exist:

- **address:** The root object of the data model for all blockchain objects. Three are created - for the smart contract itself, and for the from/to accounts participating in the transfer.
- **pool:** The fungible pool of value represented by this ERC-20 contract. This example assumes that the entire ERC-20 contract represents a single fungible pool of value, so we use a single pool under the address, simply named "pool".
- **activity:** The root grouping context for all events that happen over the lifetime of the pool (transfers and anything else).

Additionally, these objects will be created, which are specific to the individual token transfer:

- **transfer:** Maps the relevant pieces of the blockchain event into the standardized fields for a transfer, and updates balances in the platform. Attached to the **pool**.
- **event:** A lightweight entry recorded against the **activity**, and with a reference to the **pool**. Listeners and subscriptions can receive these events in order to be notified of changes in realtime.

Note that when indexing blockchain events, we tend to take an "upsert" approach - all necessary parent objects are created if they don't yet exist, along with the relevant child objects for the event being processed.

The final step of the task performs two additional updates:

- Creates an **asset** if it does not already exist, using a simple name computed from the smart contract address.
- Updates the **pool** to link it with the asset.

This step is separated here, because the considerations that determine whether an indexed pool constitutes an "asset" are often complex, and will vary by use case. In this simple example, every pool will be treated as an "asset", and no additional information is attached to the asset beyond what's available in the blockchain event.

In real world use cases, this "linking" step may often involve many other decisions - such as querying the pool's smart contract for additional info, or querying an on-chain or off-chain registry to determine what the pool actually represents. It may involve triggering another task, or matching the blockchain information to an asset that was already initialized previously. Often, the asset model will end up containing considerably more information and context beyond what is available only from indexing the blockchain.

### Testing the task

This sample task definition includes an `exampleInput` object, which can be used as input when evaluating the task. We can use this to verify that the task will behave as expected when a blockchain event is received.

Switch back to the visual editor by clicking the `<>` button again. Without making any updates to the task or inputs, click the **Evaluate** button. This will invoke the current configuration of the task, providing the example input. Evaluating the task should return a response that includes the input, the output and the context associated with the invocation that occurred. When evaluating a task, any step that updates the asset manager data model will actually perform that update, thus we can go and verify the results after evaluation. The task invocation should have:

- created three new addresses `0xc27a74561693737fc5b8e89963e6eb2d90a182ed` (address of the blockchain event - the deployed smart contract) `0x0000000000000000000000000000000000000000` (the **from** address), and `0x3ac19e1c35f1aa6994dac2ea32e405a898e00000` (the **to** address)
- created a new pool under the smart contract address with the name **pool**
- created a positive balance transfer of `1000000000000000000` for the **to** address `0x3ac19e1c35f1aa6994dac2ea32e405a898e00000`, resulting in a current balance of `1000000000000000000` for that address

To verify the above, first select **Pools** under the **Indexing** section of the navigation menu. You should see the new **pool** entry with address **0xc27a74561693737fc5b8e89963e6eb2d90a182ed**. Click on that pool and navigate to the **Balances** tab. You should see the entry **0x3ac19e1c35f1aa6994dac2ea32e405a898e00000** with a balance of **1000000000000000000**.

You should also be able to select **Assets** under the **Asset model** section, and you should see the new **pool_0xc27a74561693737fc5b8e89963e6eb2d90a182ed** asset.

If all of these items are present, you have successfully verified that the current task configuration performs the data model updates as expected. The next step is to set up the automation to trigger the task whenever blockchain events are detected.
