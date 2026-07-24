---
title: "Index ERC-20 assets"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/firefly-v1-getting-started/index-erc20
scraped_at: 2026-07-23T16:09:35.526Z
---

# Index ERC-20 assets

The final step in indexing ERC-20 tokens as assets is to create a listener, which will listen for events on the blockchain, and invoke the task to update the data model.

### Create the FireFly listener

The type of listener we will use is a FireFly listener, which will be configured to listen to events from the FireFly service in the Web3 Middleware that is connected to the Chain Infrastructure for the blockchain network.

To create the FireFly listener, select **FireFly listeners** from the **Automation** section of the navigation menu and then click **Create listener**. Provide the following configuration:

- Name: **erc20_listener**
- Invoke task:
- Select task: Select the `indexer_erc20` task
- Select version: Can be left blank to always run the newest version of the task
- Subscribe to events
- FireFly service: Select the FireFly service used to deploy the smart contract
- Event type: Select **Blockchain events**
- Smart contract manager: Select the smart contract manager where the ERC-20 smart contract was built and deployed
- Contract addresses: Select **Any address**
- Select build: Select the build that built the smart contract before it was deployed
- ABI events: These can be left as the default list of events that the built smart contract emits

Once finalized, click **Create** to create the listener.

The listener will take a few moments to have a **Started** status. The listener will start listening to all the blockchain events for the deployed smart contract and every event will result in an invocation of the associated task.

### View the indexed assets

Depending on how much activity has occurred on the blockchain for the deployed smart contract, there should be at least two task invocations. Select **Invocations** under the **Automation** section of the navigation menu to observe all the task invocations. These include:

- One for an **OwnershipTransferred** event for the initial ownership of the contract when it was deployed. This will not result in any update of the data model as it is not of the correct event type, and is rejected by the first step in the task.
- At least one **Transfer** event of given `value` for a `to` address. The outputs of the transfer will be used as the inputs to the data model update.

To verify that the data model has been updated as expected, we can inspect the created resources in the asset manager. Select **Assets** under the **Data model** section of the navigation menu. You should see a new asset entry with a name that contains the address of the deployed smart contract. The asset should have a single pool named **pool**, and in that pool at least one recipient address with a balance that matches the amount of token value that has been minted and/or transferred to that address.

### Index new blockchain activity

As well as indexing previous blockchain events, our indexer will index any new events that occur. Use the contract API of the deployed contract to invoke the `/invoke/mint` or `/invoke/transfer` API, which will result in a transfer of token value to an address. Invoking the API will result in a blockchain event that will trigger the listener, and update the balances of any partipating addresses in the data model.

We now have a fully functioning token indexer for the ERC-20 smart contract, modeling the token as an asset with a pool of address balances for that contract.

Now we have a solution for ERC-20 token standard, take a look at the [ERC-721 indexing recipe](../../../recipes/indexing/erc721-indexing/index.md)
