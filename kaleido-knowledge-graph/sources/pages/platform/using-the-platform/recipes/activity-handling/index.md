---
title: "Activity handling"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/activity-handling
scraped_at: 2026-07-23T15:54:33.432Z
---

# Activity handling

Track the progress of asynchronous activities, and trigger actions in response to significant events.

![Activity handling](../../../../../assets/docs.kaleido.io/platform/assets/images/activity-handler-7bf4466b8eed1651704b86640fb0459f.png)

- Listen to events from multiple streams of information emitted from a business process or other long running process
- Correlate each event with one or more activities
- Index pertinent information about the event as updates to the status of the activity
- Emit events when status of the activity reaches a significant threshold
- Activity handler triggered when event emitted
- Handler may perform indexing and/or some other automation tasks

<details>
<summary>Good for</summary>

- Accumulating raw events in asset modelling
- Implementing each party's actions in a multi-party flow
- Situation detection

</details>

<details>
<summary>Works well with</summary>

- Asset indexing
- Task automation

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Event listener

</details>

<details>
<summary>Consider alternatives if</summary>

- Actions need to be triggered for single events with no need to accumulate context across a number of events

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Create a set of tasks to represent different parts of a process.
- Track progression and state using Activities and Events.
- Use labels to allow efficient matching of blockchain events to Activities.
- Use idempotent task design to ensure exactly-once submission of each blockchain transaction.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

For many business processes, a single task cannot capture all of the needed steps. Some actions may be asynchronous, or may need to wait for input from an external party or system. For these cases, you will often want to create a group of tasks that trigger one another based on specific conditions, and leverage **Activities** and **Events** in the data model to record the progress and current state.

This general concept can apply to thousands of different use cases, so this recipe will focus on a single, contrived use case using ERC-721 to demonstrate the core mechanics. The **Conclusion** section will offer suggestions as to ways this could be applied in real-world scenarios. The scenario demonstrated in this recipe will utilize 3 tasks:

1. An administrative user requests allocation of an NFT to a particular user wallet.
2. Another system is triggered based on the request, which checks the request's validity and approves the NFT for transfer out of the administrator wallet.
3. The NFT is claimed by the user wallet.

#### Pre-requisites

For illustration purposes, this recipe utilizies an ERC-721 contract. You must have deployed an ERC-721 contract, created a FireFly contract API, and configured an indexer before beginning this recipe. All of these steps are covered in the [ERC-721 Indexer](../indexing/erc721-indexing/index.md) recipe.

You must have a keystore created with at least two keys - representing an administrator and a user.

You must also mint at least one ERC-721 token to be used in the recipe, and it should be held by the key that represents the "administrator".

## Usage[​](./index.md#usage "Direct link to Usage")

### Create request task[​](./index.md#create-request-task "Direct link to Create request task")

Create a task using the definition below and call it `action_nft_allocate` (or a name of your choosing).

This task takes these inputs:

- a unique "backend ID" to identify this allocation request (may have come from some existing backend system)
- the namespace, API name, and token index identifying a particular NFT on a ERC-721 contract API managed by FireFly
- the Ethereum wallet address to which the NFT will be ultimately sent

The task first validates that the API and the token exist (by querying the smart contract `ownerOf` method, which returns an error for non-existent tokens), and then it creates an **Activity** and an **Event** under that activity to record the new NFT allocation request.

> **Activities** are a construct for grouping an ordered series of **Events**. Activities may be long-lived and have many events - such as an activity to track the full lifecycle of a single asset over time. Or they may be shorter-lived like the example here - focused to the scope of a single business transaction with a finite number of expected events.

```
steps:  - name: query_api    type: firefly_request    options:      method: GET      bodyJSONEncoding: json    dynamicOptions:      namespace: input.namespace      path: '"apis/" & input.tokenApi'  - name: check_token_exists    type: firefly_request    options:      method: POST      bodyJSONEncoding: json    dynamicOptions:      namespace: input.namespace      path: '"apis/" & input.tokenApi & "/query/ownerOf"'      body: |-        {            "input": {                "tokenId": input.tokenIndex            }        }  - name: upsert_request    type: data_model_update    dynamicOptions:      activities: |-        [{            "updateType": "create_only",            "name": "allocate-nft-" & input.backendId,            "labels": {                "address": steps.query_api.data.location.address,                "tokenIndex": input.tokenIndex,                "to": input.to            },            "info": {                "backendId": input.backendId,                "namespace": input.namespace,                "tokenApi": input.tokenApi            }        }]      events: |-        [{            "updateType": "create_or_replace",            "activity": "allocate-nft-" & input.backendId,            "name": "request-allocation",            "parent": {              "type": "nft",              "ref": steps.query_api.data.location.address & "/" & input.tokenIndex            }        }]exampleInput: |-  {      "backendId": "000001",      "namespace": "firefly1",      "tokenApi": "nft1",      "tokenIndex": "1",      "to": "0x87b5938bf398c27ba123b81e413d3a643b1d9017"  }
```

### Create approval task[​](./index.md#create-approval-task "Direct link to Create approval task")

Create a task using the definition below and call it `trigger_nft_allocate_approve` (or a name of your choosing).

This task is designed to be triggered by a data model listener (configured in the next step), so its input will be the "request-allocation" event defined in the previous task.

It looks up the corresponding **Activity** and then submits an ERC-721 `approve` request, signed by a pre-configured key, to approve that the NFT can be claimed by the intended recipient. It uses an "idempotency key" derived from the activity name to ensure that FireFly will only attempt to submit this transaction once, even if the logic happens to be retried. Finally, it adds a new **Event** to the activity to log the approval.

You will need to replace `kld:///keystore/org1/key/key0` with the URI of the "administrator" signing key you've chosen for this example.

```
steps:  - name: query_activity    type: data_model_query    dynamicOptions:      activities:        equal:          - field: "'id'"            value: input.activity    stopCondition: "steps.query_activity.data.activities.count = 0"  - name: alias    type: jsonata_template    options:      template: |-        {            "activity": steps.query_activity.data.activities.items[0]        }  - name: approve    type: firefly_request    options:      method: POST      bodyJSONEncoding: json      allowFailStatus: true    dynamicOptions:      namespace: steps.alias.data.activity.info.namespace      path: '"apis/" & steps.alias.data.activity.info.tokenApi & "/invoke/approve"'      body: |-        {            "key": "kld:///keystore/org1/key/key0",            "idempotencyKey": steps.alias.data.activity.name & "-approve",            "input": {                "to": steps.alias.data.activity.labels.to,                "tokenId": steps.alias.data.activity.labels.tokenIndex            }        }    errorCondition: |-      (        steps.approve.info.status <= 200 or        steps.approve.info.status = 409 or        $contains(steps.approve.data.error, "FF23021") /* EVM revert */      ) ? false : steps.approve.data.error    stopCondition: steps.approve.info.status = 409  - name: approval_event    type: data_model_update    dynamicOptions:      events: |-        [{            "updateType": "create_or_replace",            "activity": steps.alias.data.activity.name,            "name": $contains(steps.approve.data.error, "FF23021") ?              "approve-failed" : "approve",            "parent": {              "type": "nft",              "ref": steps.alias.data.activity.labels.address & "/" & steps.alias.data.activity.labels.tokenIndex            },            "info": {              "namespace": steps.alias.data.activity.info.namespace,              "operation": steps.approve.data.id,              "error": steps.approve.data.error            }        }]exampleInput: |-  {      "id": "aev:tvdtau0lha",      "created": "2024-05-30T19:45:20.860450824Z",      "updated": "2024-05-30T19:48:45.45918014Z",      "name": "request-allocation",      "topic": "allocate-nft-000001/request-allocation",      "activity": "act:ps3n16htla",      "sequence": 163  }
```

### Create data model listener #1[​](./index.md#create-data-model-listener-1 "Direct link to Create data model listener #1")

Create a data model listener to listen for the data model events from the first task and trigger the second task above.

To create the listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **Data model** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **trigger_nft_allocate_approve**
- Invoke task:
- Select task: Select the `trigger_nft_allocate_approve` task
- Select version: Can be left blank to always run the newest version of the task
- Advanced:
- Error handling: Choose "Block"
- Topic filter: Enter `allocate-nft-.*\/request-allocation` (this regex will match the event written by `action_nft_allocate`)

Once finalized, click **Create** to create the listener.

### Create claim task[​](./index.md#create-claim-task "Direct link to Create claim task")

Create a task using the definition below and call it `trigger_nft_allocate_claim` (or a name of your choosing).

This task is designed to be triggered by a data model listener (configured in the next step), and its input will be the "approval" event defined in the [ERC-721 Indexer](../indexing/erc721-indexing/index.md) recipe.

It looks for an allocation **Activity** that matches the received token approval event, and then triggers a blockchain transaction signed by the user key to claim the NFT and transfer it to the user's wallet.

```
steps:  - name: find_activity    type: data_model_query    dynamicOptions:      activities:        labels:          equal:            - field: "'address'"              value: input.info.address            - field: "'tokenIndex'"              value: input.info.tokenIndex            - field: "'to'"              value: input.info.approved    stopCondition: steps.find_activity.data.activities.count = 0  - name: alias    type: jsonata_template    options:      template: |-        {            "activity": steps.find_activity.data.activities.items[0]        }  - name: transfer    type: firefly_request    options:      method: POST      bodyJSONEncoding: json      allowFailStatus: true    dynamicOptions:      namespace: steps.alias.data.activity.info.namespace      path: '"apis/" & steps.alias.data.activity.info.tokenApi &        "/invoke/safeTransferFrom"'      body: |-        {          "idempotencyKey": steps.alias.data.activity.name & "-claim",          "key": input.info.approved,          "input": {            "from": input.info.owner,            "to": input.info.approved,            "tokenId": input.info.tokenIndex,            "data": "0x"          }        }    errorCondition: |-      (        steps.transfer.info.status <= 200 or        steps.transfer.info.status = 409 or        $contains(steps.transfer.data.error, "FF23021") /* EVM revert */      ) ? false : steps.transfer.data.error    stopCondition: steps.transfer.info.status = 409  - name: claim_event    type: data_model_update    dynamicOptions:      events: |-        [{            "updateType": "create_or_replace",            "activity": steps.alias.data.activity.name,            "name": $contains(steps.approve.data.error, "FF23021") ?              "claim-failed" : "claim",            "parent": {              "type": "nft",              "ref": steps.alias.data.activity.labels.address & "/" & steps.alias.data.activity.labels.tokenIndex            },            "info": {              "namespace": steps.alias.data.activity.info.namespace,              "operation": steps.transfer.data.id,              "error": steps.transfer.data.error            }        }]exampleInput: >-  {      "id": "aev:wyeo1na9hc",      "created": "2024-05-30T20:56:33.066360348Z",      "updated": "2024-05-30T20:56:33.066360348Z",      "name": "approval-000000125551_000000_000000",      "info": {          "address": "0x46949e1416bd812e737191605006494ef8b27e27",          "blockNumber": "125551",          "protocolId": "000000125551/000000/000000",          "transactionHash": "0x2d3534c250f0f5be3c6abf9a38b6eae0658a3cd49dd4149b3fa0088ef8deeeb0",          "owner": "0xb3c5c59f67999bb8beaa59ac15fcd732adcdc685",          "approved": "0x87b5938bf398c27ba123b81e413d3a643b1d9017",          "tokenIndex": "1"      },      "parent": {          "type": "nft",          "ref": "ant:gwdf2hyu50"      },      "topic": "nft-0x46949e1416bd812e737191605006494ef8b27e27-1/approval-000000125551_000000_000000",      "activity": "act:mxfr7vqdzm",      "asset": "ast:namtaxtw0n",      "sequence": 164  }
```

### Create data model listener #2[​](./index.md#create-data-model-listener-2 "Direct link to Create data model listener #2")

Create a data model listener to listen for the data model events from the ERC-721 indexer and trigger the third task above.

To create the listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **Data model** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **trigger_nft_allocate_claim**
- Invoke task:
- Select task: Select the `trigger_nft_allocate_claim` task
- Select version: Can be left blank to always run the newest version of the task
- Advanced:
- Error handling: Choose "Block"
- Topic filter: Enter `nft-.*\/approval-.*` (this regex will match an event written by `indexer_erc721`)

Once finalized, click **Create** to create the listener.

### Trigger the tasks[​](./index.md#trigger-the-tasks "Direct link to Trigger the tasks")

Return to the Tasks list, select the `action_nft_allocate` task, and then select the **Builder** tab. Edit the example input to specify a unique "backend ID" of your choosing, the FireFly namespace and contract API name representing your ERC-721 contract, the token index of an ERC-721 token held by the "administrator" key, and a "to" address representing the "user" key. Use the "Evaluate" button to execute the task.

You should see the following steps occur in order:

- The `action_nft_allocate` task will complete successfully.
- A new **Activity** will be created with the name `allocate-nft-<backend ID>`.
- A new **Invocation** will be automatically triggered for the task `trigger_nft_allocate_approve`, and will succeed.
- A new "approval" event will be logged by the ERC-721 indexer and added to the events list of the **NFT**.
- A new **Invocation** will be automatically triggered for the task `trigger_nft_allocate_claim`, and will succeed.
- A new **Transfer** will be logged by the ERC-721 indexer to show the **NFT** has moved to the user wallet.

At the end of the process, the `allocate-nft-<backend ID>` activity should have a record of all the **Events** that occurred as part of the sequence.

If you attempt to allocate a token that is not owned by the "administrator" wallet, the tasks should still succeed, but the activity will contain a failure event to show that the NFT allocation failed.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

As noted in the introduction, this is only an example to provide a starting point for more realistic sequences. Some possible ways that this example could be altered to make it more useful:

- Rather than triggering the initial `action_nft_allocate` task by hand, it could be triggered via the asset manager API from an external system, passing in a backend ID to tie it to an existing process.
- The `trigger_nft_allocate_approve` task could be enhanced to provide additional pre-approval logic, such as by adding [policy rules](../policy-rules/index.md), or by incorporating an [EIP-712 signature](../eip-712-signing/index.md) that could be verified by the smart contract.
- Either of the trigger tasks (`trigger_nft_allocate_approve` or `trigger_nft_allocate_claim`) could be completely replaced by external logic that ties into another system. You could delete the **Task** and its **Listener**, and instead use a **Subscription** to listen for the relevant data model **Events** (via webhook or websocket). The external logic could then trigger the next task via API when appropriate.

These are just a few possibilities based on this example as a starting point. However, the basic concepts demonstrated in this recipe - modular logic, state tracking, asynchronous event handling, idempotent submission - are applicable to a wide range of use cases.
