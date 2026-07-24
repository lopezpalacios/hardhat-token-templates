---
title: "ERC-721 indexing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/indexing/erc721-indexing
scraped_at: 2026-07-23T16:09:47.690Z
---

# ERC-721 indexing

Track balances and events related to ERC-721 tokens

## Overview[​](./index.md#overview "Direct link to Overview")

- Deploy a new ERC-721 token contract, or locate one already deployed on-chain.
- Configure automation to interpret the blockchain events from the contract, and build a customizable asset model from the tokens.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

[ERC-721](https://ethereum.org/en/developers/docs/standards/tokens/erc-721/) is a common Ethereum token standard for representing non-fungible tokens, or NFTs. By configuring token indexing, you can scan the blockchain for ERC-721 tokens (all tokens, or tokens from specific contracts) and bring them into the asset manager data model, where you can track balances and run reports.

## Usage[​](./index.md#usage "Direct link to Usage")

### Build ERC-721 contract[​](./index.md#build-erc-721-contract "Direct link to Build ERC-721 contract")

Any standards-compliant ERC-721 contract can be used. If you have a contract already, it can be imported via GitHub, or as pre-compiled bytecode by using **Contract manager**.

If you'd like to generate a simple ERC-721 contract for testing, you can use **Contract manager** to generate one with the following parameters:

- Contract type: **Non-fungible: ERC-721**
- Name: **RecipeERC721**
- Symbol: **ERC721TKN**
- Features: select **Mintable**, **Auto increment IDs**, **Burnable**, and **URI storage**

Click **Next** and then provide the configuration for the build itself as follows:

- Name: **RecipeERC721_build**
- Path: Set path to **contracts** and click **Add**
- Compile settings: Keep the selected default values

Click **Create** to create the build.

### Deploy ERC-721 contract and API[​](./index.md#deploy-erc-721-contract-and-api "Direct link to Deploy ERC-721 contract and API")

If starting with a new (not yet deployed) ERC-721 contract, use **Contract manager** to deploy an instance of your contract.

Once deployed, use **Contract manager** to create a contract API, using an API name of your choice.

### Create indexer task[​](./index.md#create-indexer-task "Direct link to Create indexer task")

Create a task to process relevant events from ERC-721 contracts and update the data model. The task below provides a starter for an indexer that handles `Transfer` and `Approval` events as defined in the [ERC-721](https://ethereum.org/en/developers/docs/standards/tokens/erc-721/) standard, as well as `MetadataUpdate` events as defined in the [ERC-4906](https://eips.ethereum.org/EIPS/eip-4906) extension.

#### Contract compatibility

This indexer task assumes the event parameters are named as follows:

event Transfer(address indexed from, address indexed to, uint256 indexed tokenId) event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId) event MetadataUpdate(uint256 _tokenId)

This matches the naming used in the well-adopted [OpenZeppelin](https://github.com/OpenZeppelin/openzeppelin-contracts) samples for this standard. If your contract uses different parameter names, the task may need to be adjusted accordingly.

If your contract does not implement the ERC-4906 extension (does not emit `MetadataUpdate`), then you may choose to remove the section specific to that event. If you do not use this event *but still need token URI indexing* (such as was the case in some older OpenZeppelin samples), you may choose to keep the `query_uri` step below, but trigger it under different circumstances - such as when processing a token mint (a `Transfer` from address `0x0000000000000000000000000000000000000000`).

#### Linking NFTs to assets

Interpreting which indexed NFTs represent "assets" can be very specific to the goals of a particular network and use case. For the simple case where you are *only* indexing (recording things that have happened on the blockchain), the task here is suitable to create an asset in the asset model for every NFT found.

In many use cases, you may need to create assets in a richer manner. You may choose to query additional info from the NFT smart contract in order to generate more descriptive assets and collections. Or you may choose to query an on-chain or off-chain registry maintained by an operator of the network, in order to pull in additional information about the assets that these NFTs represent. If you are both creating and indexing the NFTs, you may want to match the indexed NFT with additional data that you added to the data model *prior* to minting. All of these are possible by altering the task here, or by triggering other tasks to aggregate the necessary asset information together.

#### Task definition

Use **Asset manager** to create a new task named `indexer_erc721` (or with a name of your choosing). From the **Builder** panel, choose the `<>` button to enter the **code** view, and paste the task definition below. Edit as needed for your use case, then click **Save version** to save it.

```
steps:  - name: naming    type: jsonata_template    options:      template: |-        (          $tokenId := $exists(input.blockchainEvent.output._tokenId) ?              $string(input.blockchainEvent.output._tokenId) :              $string(input.blockchainEvent.output.tokenId);          {            "tokenId": $tokenId,            "nft": $tokenId,            "nftQualified": input.blockchainEvent.info.address & "/" & $tokenId,            "activity": "nft-" & input.blockchainEvent.info.address & "-" & $tokenId,            "protocolIdSafe": $replace(input.blockchainEvent.protocolId, "/", "_")          }        )    stopCondition: |-      $not(        (          input.blockchainEvent.info.signature = "Transfer(address,address,uint256)" and          $exists(input.blockchainEvent.output.tokenId)        ) or        (          input.blockchainEvent.info.signature = "Approval(address,address,uint256)" and          $exists(input.blockchainEvent.output.tokenId)        ) or        (          input.blockchainEvent.info.signature = "MetadataUpdate(uint256)" and          $exists(input.blockchainEvent.output._tokenId)        )      )  - name: common_upsert    type: jsonata_template    options:      template: |-        {          "addresses": [{            "updateType": "create_or_ignore",            "address": input.blockchainEvent.info.address,            "contract": true          }],          "activities": [{            "updateType": "create_or_ignore",            "name": steps.naming.data.activity          }],          "nfts": [{            "updateType": "create_or_ignore",            "name": steps.naming.data.nft,            "standard": "ERC-721",            "tokenIndex": steps.naming.data.tokenId,            "address": input.blockchainEvent.info.address,            "firefly": {              "namespace": input.blockchainEvent.namespace            }          }]        }  # Approval  - name: approval_upsert    type: data_model_update    skip: input.blockchainEvent.name != "Approval"    dynamicOptions:      addresses: steps.common_upsert.data.addresses      nfts: steps.common_upsert.data.nfts      activities: steps.common_upsert.data.activities      events: |-        [{            "updateType": "create_or_replace",            "name": "approval-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "nft",              "ref": steps.naming.data.nftQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "owner": input.blockchainEvent.output.owner,              "approved": input.blockchainEvent.output.approved,              "tokenIndex": steps.naming.data.tokenId            }        }]  # Metadata Update  - name: metadata_upsert    type: data_model_update    skip: input.blockchainEvent.name != "MetadataUpdate"    dynamicOptions:      addresses: steps.common_upsert.data.addresses      nfts: steps.common_upsert.data.nfts      activities: steps.common_upsert.data.activities      events: |-        [{            "updateType": "create_or_replace",            "name": "metadata-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "nft",              "ref": steps.naming.data.nftQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "tokenIndex": steps.naming.data.tokenId            }        }]  - name: query_uri    type: invoke_task    skip: input.blockchainEvent.name != "MetadataUpdate"    options:      taskName: indexer_erc721_query_uri    dynamicOptions:      activity: steps.naming.data.activity      idempotencyKey: input.id      input: |-        {          "nft": steps.common_upsert.data.nfts[0],          "blockNumber": input.blockchainEvent.info.blockNumber        }  # Transfer  - name: transfer_upsert    type: data_model_update    skip: input.blockchainEvent.name != "Transfer"    dynamicOptions:      addresses: |-        $append(          steps.common_upsert.data.addresses,          [            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output.from            },            {              "updateType": "create_or_ignore",              "address": input.blockchainEvent.output.to            }          ]        )      nfts: steps.common_upsert.data.nfts      activities: steps.common_upsert.data.activities      transfers: |-        [{            "updateType": "create_or_replace",            "protocolId": input.blockchainEvent.protocolId,            "from": input.blockchainEvent.output.from,            "to": input.blockchainEvent.output.to,            "amount": "1",            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {              "type": "nft",              "ref": steps.naming.data.nftQualified            },            "firefly": {              "namespace": input.blockchainEvent.namespace            },            "info": {              "blockNumber": input.blockchainEvent.info.blockNumber            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "transfer-" & steps.naming.data.protocolIdSafe,            "activity": steps.naming.data.activity,            "parent": {              "type": "nft",              "ref": steps.naming.data.nftQualified            },            "info": {              "address": input.blockchainEvent.info.address,              "blockNumber": input.blockchainEvent.info.blockNumber,              "protocolId": input.blockchainEvent.protocolId,              "transactionHash": input.blockchainEvent.info.transactionHash,              "tokenIndex": steps.naming.data.tokenId            }        }]  # Simple linkage to create an asset for every NFT indexed  - name: asset_naming    type: jsonata_template    options:      template: |-        {            "collection": input.blockchainEvent.info.address,            "asset": "nft_" & input.blockchainEvent.info.address & "_" & steps.naming.data.tokenId        }  - name: link_asset    type: data_model_update    dynamicOptions:      collections: |-        [{            "updateType": "create_or_ignore",            "name": steps.asset_naming.data.collection        }]      assets: |-        [{            "updateType": "create_or_ignore",            "name": steps.asset_naming.data.asset,            "collection": steps.asset_naming.data.collection        }]      nfts: |-        [{            "updateType": "update_only",            "name": steps.naming.data.nft,            "address": input.blockchainEvent.info.address,            "asset": steps.asset_naming.data.asset        }]exampleInput: >-  {      "blockchainEvent": {          "id": "093eaf3a-77bb-408c-9100-4564d3a3db29",          "source": "fftokens:s-7rfpvso9iq",          "namespace": "org1",          "name": "Transfer",          "protocolId": "000000019162/000000/000000",          "output": {              "from": "0x0000000000000000000000000000000000000000",              "to": "0xf6b7ed4ad814ce398aa122dfb73f231b83e2f7b3",              "tokenId": "12"          },          "info": {              "address": "0x93d56a1e47c87efb0b45d54341b867f66a2f2f4e",              "blockNumber": "19162",              "logIndex": "0",              "signature": "Transfer(address,address,uint256)",              "transactionHash": "0x320b418117638aaf8bdcde07fe7fe39a6fc4e490ad68d6298ad33d24ebb7c737",              "transactionIndex": "0"          },          "timestamp": "2024-03-06T16:24:23Z",          "tx": {              "type": "token_transfer",              "blockchainId": "0x320b418117638aaf8bdcde07fe7fe39a6fc4e490ad68d6298ad33d24ebb7c737"          }      }  }
```

### Create helper task for token URI lookup[​](./index.md#create-helper-task-for-token-uri-lookup "Direct link to Create helper task for token URI lookup")

The task above contains an `invoke_task` step, with a reference to a separate task named `indexer_erc721_query_uri`. Below is a description and implementation of that task.

Delegating this to a separate task allows for a separation of "indexing" from other data lookups. Keeping the indexing task as streamlined as possible (just parsing blockchain events and updating the data model, without performing additional requests) will generally yield the best indexing performance.

#### Contract compatibility

ERC-721 defines an optional "metadata extension," which includes a queryable metadata URI associated with each NFT. Often this URI is an important piece of data to be recorded, and points to additional metadata, images, etc associated with the token (generally stored off-chain in IPFS or similar). However, this URI is not emitted in any (standard) events - the only way to discover a token's URI is to query the smart contract directly. This task can perform that query, in order to look up an NFT's URI when it is set or changed.

When invoked with suitable inputs, this task will query the `tokenURI()` method of the NFT smart contract, and will update the URI field on the indexed NFT in the data model.

If your contract does not implement `tokenURI()`, or you do not care to index token URIs, your `indexer_erc721` task can be edited to *not* invoke this extra task.

#### Task definition

```
steps:  - name: format_input    type: javascript    options:      function: |-        {            return {                tokenIndex: "0x" + BigInt(input.nft.tokenIndex).toString(16),                blockNumber: "0x" + BigInt(input.blockNumber).toString(16),            }        }  - name: query_uri    type: firefly_request    options:      bodyJSONEncoding: json      method: POST      path: contracts/query    dynamicOptions:      namespace: input.nft.firefly.namespace      body: |-        {          "input": {            "tokenId": steps.format_input.data.tokenIndex          },          "location": {            "address": input.nft.address          },          "options": {            "blockNumber": steps.format_input.data.blockNumber          },          "method": {            "name": "tokenURI",            "pathname": "tokenURI",            "params": [              {                "name": "tokenId",                "schema": {                  "oneOf": [                    {                      "type": "string"                    },                    {                      "type": "integer"                    }                  ],                  "details": {                    "type": "uint256",                    "internalType": "uint256"                  }                }              }            ],            "returns": [              {                "name": "",                "schema": {                  "type": "string",                  "details": {                    "type": "string",                    "internalType": "string"                  }                }              }            ],            "details": {              "stateMutability": "view"            }          }        }  - name: format_uri    type: jsonata_template    options:      template: |-        {            "uri": steps.query_uri.data.output,            "uriSafe": $replace(              $replace(steps.query_uri.data.output, "ipfs://", ""),              /[^a-zA-Z0-9]+/, "_")        }    stopCondition: $not($exists(steps.format_uri.data.uri))  - name: update_nft    type: data_model_update    dynamicOptions:      nfts: |-        [{            "updateType": "update_only",            "name": input.nft.name,            "address": input.nft.address,            "uri": steps.format_uri.data.uri        }]      activities: |-        [{            "updateType": "create_or_update",            "name": "nfturi-" & steps.format_uri.data.uriSafe,            "labels": {              "address": input.nft.address,              "nft": input.nft.name            }        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "nft-info",            "activity": "nfturi-" & steps.format_uri.data.uriSafe,            "parent": {              "type": "nft",              "ref": input.nft.address & "/" & input.nft.name            },            "info": {              "uri": steps.format_uri.data.uri            }        }]
```

### Create the FireFly listener[​](./index.md#create-the-firefly-listener "Direct link to Create the FireFly listener")

Finally, you must create a FireFly listener to listen for the relevant blockchain events and trigger the indexing task.

To create the FireFly listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **FireFly** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **erc721_listener**
- Invoke task:
- Select task: Select the `indexer_erc721` task
- Select version: Can be left blank to always run the newest version of the task
- Subscribe to events
- FireFly service: Select the FireFly service used to deploy the smart contract
- Event type: Select **Blockchain events**
- Smart contract manager: Select the smart contract manager where the ERC-721 smart contract was built and deployed
- Contract addresses: Select **Any address** (or specify one or more contract addresses to be indexed)
- Select build: Select the build that built the smart contract before it was deployed
- ABI events: These can be left as the default list of events that the built smart contract emits

Once finalized, click **Create** to create the listener.

The listener will take a few moments to have a **Started** status. The listener will start listening to all the blockchain events for the deployed smart contract and every event will result in an invocation of the associated task.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You now have a functional system to listen for relevant blockchain events from an ERC-721 contract and map them into the asset manager data model.

To verify, use the contract API to mint a new NFT. If everything was configured correctly, the new NFT should be viewable under **NFTs** in the **Indexing** section. If you used the simple asset linking logic above, the new asset should also be viewable under **Assets** in the **Asset model**. You can explore the additional pages linked from these items to see a record of **Events**, **Transfers**, and **Balance changes**.
