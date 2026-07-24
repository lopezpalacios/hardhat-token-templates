---
title: "ERC-1400 indexing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/indexing/erc1400-indexing
scraped_at: 2026-07-23T16:09:46.730Z
---

# ERC-1400 indexing

Track balances and events related to ERC-1400 tokens

## Overview[​](./index.md#overview "Direct link to Overview")

- Deploy a new ERC-1400 token contract, or locate one already deployed on-chain.
- Configure automation to interpret the blockchain events from the contract, and build a customizable asset model from the tokens.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

[ERC-1400](https://thesecuritytokenstandard.org/) is an Ethereum token standard for representing financial securities. By configuring token indexing, you can scan the blockchain for ERC-1400 tokens (all tokens, or tokens from specific contracts) and bring them into the asset manager data model, where you can track balances and run reports.

Note that ERC-1400 is an extension to ERC-20, and is itself an umbrella standard that rolls up multiple enhancements from prior proposals. The recipe here is specifically focused around the events from [ERC-1410](https://github.com/ethereum/eips/issues/1410), which describes "partially fungible" or "partitioned" tokens. This set of events work together to provide a complete, partition-aware picture of token movements and balances. An ERC-1400 contract will also emit many other events in parallel, including standard ERC-20 transfer events - so an [ERC-20 indexer](../erc20-indexing/index.md) would *also* be able to index the same contract, albeit with less detail. Remember to take this into consideration, particularly if you use multiple different indexers in the same asset manager.

## Usage[​](./index.md#usage "Direct link to Usage")

### Build and deploy ERC-1400 contract[​](./index.md#build-and-deploy-erc-1400-contract "Direct link to Build and deploy ERC-1400 contract")

Any standards-compliant ERC-1400 contract can be used. The Kaleido samples include a variety of ERC-1400 contracts that can be used as a starting point.

If you have a contract already, it can be imported via GitHub, or as pre-compiled bytecode by using **Contract manager**. If starting with a new (not yet deployed) contract, use **Contract manager** to deploy an instance of your contract. Once deployed, use **Contract manager** to create a contract API, using an API name of your choice.

### Create indexer task[​](./index.md#create-indexer-task "Direct link to Create indexer task")

Create a task to process relevant events from ERC-1400 contracts and update the data model. The task below provides a starter for an indexer that handles `IssuedByPartition`, `RedeemedByPartition`, and `TransferByPartition` events as defined in the ERC-1400 standard.

#### Contract compatibility

This indexer task assumes the event parameters are named as follows:

event IssuedByPartition( bytes32 indexed _partition, address indexed _operator, address indexed _to, uint256 _value, bytes _data, bytes _operatorData )

event RedeemedByPartition( bytes32 indexed _partition, address indexed _operator, address indexed _from, uint256 _value, bytes _data, bytes _operatorData )

event TransferByPartition( bytes32 indexed _fromPartition, address _operator, address indexed _from, address indexed _to, uint256 _value, bytes _data, bytes _operatorData )

If your contract uses different parameter names, the task may need to be adjusted accordingly.

#### Linking pools to assets

Interpreting which indexed pools represent "assets" can be very specific to the goals of a particular network and use case. The task here is suitable to create an asset in the asset model for each ERC-1400 contract found, and a separate pool within that asset for each partition within the contract. Depending on your use case, you may wish to create assets based on other criteria and triggers, or you may wish to divide things differently in the data model relative to your ERC-1400 contracts and partitions.

#### Task definition

Use **Asset manager** to create a new task named `indexer_erc1400` (or a name of your choosing). From the **Builder** panel, choose the `<>` button to enter the **code** view, and paste the task definition below. Edit as needed for your use case, then click **Save version** to save it.

```
steps:  - name: naming    type: jsonata_template    options:      template: |-        (          $partition := $exists(input.blockchainEvent.output._partition) ?              $string(input.blockchainEvent.output._partition) :              $string(input.blockchainEvent.output._fromPartition);          {            "partition": $partition,            "pool": $partition,            "poolQualified": input.blockchainEvent.info.address & "/" & $partition,            "activity": "pool-" & input.blockchainEvent.info.address & "-" & $partition,            "protocolIdSafe": $replace(input.blockchainEvent.protocolId, "/", "_")          }        )    stopCondition: |-      $not(        input.blockchainEvent.info.signature = "IssuedByPartition(bytes32,address,address,uint256,bytes,bytes)" or        input.blockchainEvent.info.signature = "RedeemedByPartition(bytes32,address,address,uint256,bytes,bytes)" or        input.blockchainEvent.info.signature = "TransferByPartition(bytes32,address,address,address,uint256,bytes,bytes)"      )  - name: common_upsert    type: jsonata_template    options:      template: |-        {          "addresses": [{            "updateType": "create_or_ignore",            "address": input.blockchainEvent.info.address,            "contract": true          }],          "activities": [{            "updateType": "create_or_ignore",            "name": steps.naming.data.activity          }],          "pools": [{            "updateType": "create_or_ignore",            "address": input.blockchainEvent.info.address,            "name": steps.naming.data.pool,            "standard": "ERC-1400",            "firefly": {              "namespace": input.blockchainEvent.namespace            }          }]        }  # IssuedByPartition  - name: issue_upsert    type: data_model_update    skip: input.blockchainEvent.name != "IssuedByPartition"    dynamicOptions:      activities: steps.common_upsert.data.activities      pools: steps.common_upsert.data.pools      addresses: |-        $append(          steps.common_upsert.data.addresses,          [            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output._to            }          ]        )      transfers: |-        [{            "updateType": "create_or_replace",            "protocolId": input.blockchainEvent.protocolId,            "to": input.blockchainEvent.output._to,            "amount": input.blockchainEvent.output._value,            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "firefly": {              "namespace": input.namespace            },            "info": {              "blockNumber": input.blockchainEvent.info.blockNumber            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "issue-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "partition": steps.naming.data.partition            }        }]  # TransferByPartition  - name: transfer_upsert    type: data_model_update    skip: input.blockchainEvent.name != "TransferByPartition"    dynamicOptions:      activities: steps.common_upsert.data.activities      pools: steps.common_upsert.data.pools      addresses: |-        $append(          steps.common_upsert.data.addresses,          [            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output._from            },            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output._to            }          ]        )      transfers: |-        [{            "updateType": "create_or_replace",            "protocolId": input.blockchainEvent.protocolId,            "from": input.blockchainEvent.output._from,            "to": input.blockchainEvent.output._to,            "amount": input.blockchainEvent.output._value,            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "firefly": {              "namespace": input.namespace            },            "info": {              "blockNumber": input.blockchainEvent.info.blockNumber            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "transfer-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "partition": steps.naming.data.partition            }        }]  # RedeemedByPartition  - name: redeem_upsert    type: data_model_update    skip: input.blockchainEvent.name != "RedeemedByPartition"    dynamicOptions:      activities: steps.common_upsert.data.activities      pools: steps.common_upsert.data.pools      addresses: |-        $append(          steps.common_upsert.data.addresses,          [            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output._from            }          ]        )      transfers: |-        [{            "updateType": "create_or_replace",            "protocolId": input.blockchainEvent.protocolId,            "from": input.blockchainEvent.output._from,            "amount": input.blockchainEvent.output._value,            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "firefly": {              "namespace": input.namespace            },            "info": {              "blockNumber": input.blockchainEvent.info.blockNumber            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "redeem-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "pool",              "ref": steps.naming.data.poolQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "partition": steps.naming.data.partition            }        }]  # Simple linkage to create an asset for every pool indexed  - name: link_asset    type: data_model_update    dynamicOptions:      assets: |-        [{            "updateType": "create_or_ignore",            "name": "erc1400-" & input.blockchainEvent.info.address        }]      pools: |-        [{            "updateType": "update_only",            "address": input.blockchainEvent.info.address,            "name": steps.naming.data.pool,            "asset": "erc1400-" & input.blockchainEvent.info.address        }]exampleInput: >-  {      "id": "dcc5f11a-f7d6-4d7d-8a95-c009baf31d13",      "sequence": 42,      "type": "blockchain_event_received",      "namespace": "firefly1",      "reference": "a7334df4-93aa-4fa8-91ef-d66782e6be15",      "topic": "kaleido.s-17ppuhxoqx.fsb-sa5gp0vu62.topic",      "created": "2024-05-20T21:10:00.373186471Z",      "blockchainEvent": {          "id": "a7334df4-93aa-4fa8-91ef-d66782e6be15",          "source": "ethereum",          "namespace": "firefly1",          "name": "IssuedByPartition",          "listener": "63478c0d-cb79-4576-90b2-ea99dfca5114",          "protocolId": "000000027662/000000/000002",          "output": {              "_data": "0x",              "_operator": "0x3ea450674fcfb37ff53bd620311f0073070bfeab",              "_operatorData": "0x",              "_partition": "0x64656661756c7400000000000000000000000000000000000000000000000000",              "_to": "0x3ea450674fcfb37ff53bd620311f0073070bfeab",              "_value": "1000000000000000000000"          },          "info": {              "address": "0x78364de4cdc6bec760cc6cd4e91a0fa1e7d9ae07",              "blockHash": "0x8756d91033a9555cb1a8147d74e557f0ad75457adfa55777d1db29545156401e",              "blockNumber": "27662",              "listenerId": "018f97d6-57c3-4618-0c52-705ecf7da460",              "listenerName": "ff-sub-firefly1-63478c0d-cb79-4576-90b2-ea99dfca5114",              "logIndex": "2",              "removed": false,              "signature": "IssuedByPartition(bytes32,address,address,uint256,bytes,bytes)",              "streamId": "018f883b-05c1-aa86-8c90-d95175112b4f",              "subId": "018f97d6-57c3-4618-0c52-705ecf7da460",              "timestamp": "2024-05-20T21:09:59Z",              "topics": [                  "0xf0ded82afbb1bb3ff3fc48cb2a26584aa84e4af0bf309c804ecdb94d0f6a98bb",                  "0x64656661756c7400000000000000000000000000000000000000000000000000",                  "0x0000000000000000000000003ea450674fcfb37ff53bd620311f0073070bfeab",                  "0x0000000000000000000000003ea450674fcfb37ff53bd620311f0073070bfeab"              ],              "transactionHash": "0x66dcae602875cd1929ee524eb0405e42e0ab44aae45531cb4f7f217b69585f4d",              "transactionIndex": "0"          },          "timestamp": "2024-05-20T21:09:59Z",          "tx": {              "blockchainId": "0x66dcae602875cd1929ee524eb0405e42e0ab44aae45531cb4f7f217b69585f4d"          }      }  }
```

### Create the FireFly listener[​](./index.md#create-the-firefly-listener "Direct link to Create the FireFly listener")

Next, create a FireFly listener to listen for the relevant blockchain events and trigger the indexing task.

To create the FireFly listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **FireFly** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **erc1400_listener**
- Invoke task:
- Select task: Select the `indexer_erc1400` task
- Select version: Can be left blank to always run the newest version of the task
- Subscribe to events
- FireFly service: Select the FireFly service used to deploy the smart contract
- Event type: Select **Blockchain events**
- Smart contract manager: Select the smart contract manager where the ERC-1400 smart contract was built and deployed
- Contract addresses: Select **Any address** (or specify one or more contract addresses to be indexed)
- Select build: Select the build that built the smart contract before it was deployed
- ABI events: These can be left as the default list of events that the built smart contract emits

Once finalized, click **Create** to create the listener.

The listener will take a few moments to have a **Started** status. The listener will start listening to all the blockchain events for the deployed smart contract and every event will result in an invocation of the associated task.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You now have a functional system to listen for relevant blockchain events from an ERC-1400 contract and map them into the asset manager data model.

To verify, use the contract API to issue, transfer, and/or redeem some tokens. If everything was configured correctly, the new pool should be viewable under **Pools** in the **Indexing** section. If you used the simple asset linking logic above, the new asset should also be viewable under **Assets** in the **Asset model**. You can explore the additional pages linked from these items to see a record of **Events**, **Transfers**, and **Balance changes**.
