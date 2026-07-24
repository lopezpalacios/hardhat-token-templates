---
title: "Listeners & subscriptions"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/listeners
scraped_at: 2026-07-23T16:09:20.631Z
---

# Listeners & subscriptions

The ability to reliably stream and contextualize blockchain events is paramount for any web3 application, especially given enterprise requirements around performance and privacy.

Listeners & Subscriptions in the Asset Manager reliably deliver on and off-chain events processed through the Kaleido platform to the endpoint(s) of your choosing.

### Listeners[​](./index.md#listeners "Direct link to Listeners")

Listeners in the Asset Manager define what events you care to track across your blockchain(s) and networks, then give you the tools to determine what should be done with the event data when emitted. Users have complete flexibility to define their own event criteria based on the rich metadata tracked and efficiently surfaced through platform.

Listeners in the Asset Manager are linked to workflow objects called [Tasks](../tasks/index.md) which determine what happens with the event data that meets your specific criteria once it's captured, whether that be to index that event, update balances in the data model, trigger an external workflow, etc. There are two types of Listeners that you can configure in the Asset Manager:

**FireFly Listeners**

These listeners queue off of the [FireFly service's](../../../../web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md) event orchestration engine, which captures events derived from your blockchains or from off-chain data sources relevant to your network.

In the case of Blockchain events, users can either leverage the contract ABIs stored in their Contract Manager service or manually provide contract addresses and ABI events to define the criteria for the events they care to listen to.

In the case of off-chain events, users can specify which topics and/or labels of FireFly events they are interested in. Users most commonly listen for private or public messages sent from one FireFly member to another in a multiparty network. FireFly's rich metadata fields ensure that the appropriate data is exposed on each event to appropriately categorize them by listener.

![FF Listeners](../../../../../../assets/docs.kaleido.io/platform/assets/images/firefly_listener-4a8e300ce13701fa560b8d89a391d934.png)

**Data model listeners**

These are triggered by events that are derived from the Asset Manager's Data Model, such as updates to balances, new metadata objects, changes in KYC status, etc. This is an extremely useful tool when looking to link or trigger workflows based off of asyncronous actions that depend on data from different systems. An example of data model listeners in action can be explored in the [Activity Recipe quick start](../../../../using-the-platform/recipes/activity-handling/index.md).

![Data model listeners](../../../../../../assets/docs.kaleido.io/platform/assets/images/datamodel_listener-b6d0fdab41a7a138d04c2ac41ffa9e2f.png)

### Subscriptions[​](./index.md#subscriptions "Direct link to Subscriptions")

Subscriptions exist to deliver data model events from the Asset Manager to an external webhook or websocket of your choosing.

You can choose a topic filter to target a subset of data model events, and can configure the error handling behaviour as needed.

![Subscriptions](../../../../../../assets/docs.kaleido.io/platform/assets/images/subscription_am-442e06b67cced05aafe456a5e7c6a061.png)
