---
title: "ERC-1155 indexing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/indexing/erc1155-indexing
scraped_at: 2026-07-23T16:09:45.781Z
---

# ERC-1155 indexing

Track balances and events related to ERC-1155 tokens

## Overview[​](./index.md#overview "Direct link to Overview")

- Deploy a new ERC-1155 token contract, or locate one already deployed on-chain.
- Configure automation to interpret the blockchain events from the contract, and build a customizable asset model from the tokens.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

[ERC-1155](https://ethereum.org/en/developers/docs/standards/tokens/erc-1155/) is an Ethereum token standard for representing many types of tokens. It is intentionally less opinionated than other standards such as [ERC-20](../erc20-indexing/index.md) and [ERC-721](../erc721-indexing/index.md), and can be used to represent fungible, non-fungible, or even semi-fungible tokens. On the positive side, you can represent many types of tokens within the same contract, and can leverage advanced features like batch operations and hooks. On the negative side, the unopinionated nature of the contract means it may require more customization to form it to a given use case, and it can be more difficult to index and interoperate with ERC-1155 contracts in a generic way.

Although crafting a custom ERC-1155 contract is outside the scope of this recipe, it will demonstrate one way to configure indexing for ERC-1155 tokens. This will allow you to scan the blockchain for ERC-1155 tokens and bring them into the asset manager data model, where you can track balances and run reports.

## Usage[​](./index.md#usage "Direct link to Usage")

### Build ERC-1155 contract[​](./index.md#build-erc-1155-contract "Direct link to Build ERC-1155 contract")

Any standards-compliant ERC-1155 contract can be used. If you have a contract already, it can be imported via GitHub, or as pre-compiled bytecode by using **Contract manager**.

If you'd like to generate a simple ERC-1155 contract for testing, you can use **Contract manager** to generate one with the following parameters:

- Contract type: **Multi-token: ERC-1155**
- Name: **RecipeERC1155**
- Features: select **Mintable** and **Burnable**

Click **Next** and then provide the configuration for the build itself as follows:

- Name: **RecipeERC1155_build**
- Path: Set path to **contracts** and click **Add**
- Compile settings: Keep the selected default values

Click **Create** to create the build.

### Deploy ERC-1155 contract and API[​](./index.md#deploy-erc-1155-contract-and-api "Direct link to Deploy ERC-1155 contract and API")

If starting with a new (not yet deployed) ERC-1155 contract, use **Contract manager** to deploy an instance of your contract.

Once deployed, use **Contract manager** to create a contract API, using an API name of your choice.

### Create indexer task[​](./index.md#create-indexer-task "Direct link to Create indexer task")

Create a task to process relevant events from ERC-1155 contracts and update the data model. The task below provides a starter for an indexer that handles `TransferSingle` and `TransferBatch` events as defined in the [ERC-1155](https://ethereum.org/en/developers/docs/standards/tokens/erc-1155/) standard.

#### Contract compatibility

This indexer task assumes the event parameters are named as follows:

event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value) event TransferBatch(address indexed operator, address indexed from, address indexed to, uint256[] ids, uint256[] values)

This matches the naming used in the well-adopted [OpenZeppelin](https://github.com/OpenZeppelin/openzeppelin-contracts) samples for this standard. If your contract uses different parameter names, the task may need to be adjusted accordingly.

#### Fungible or non-fungible

This indexer task chooses to interpret ERC-1155 tokens as **NFTs**, even though you can create multiple instances of each token. Because they have a token index and a URI, ERC-1155 tokens are most similar to NFTs, and are frequently treated this way. Tokens of different indexes are non-fungible to each other (each index represents a unique token), even though many addresses may hold a "copy" of the same token. As one example, this is frequently the case with gaming items (one of the motivating use cases in the ERC-1155 design) - a "unique" sword can be represented by a singular token index, although many players may be able to own that sword.

Note that depending on your use case and specific ERC-1155 implementation, it could be just as accurate to model ERC-1155 tokens as **pools** instead of **NFTs**.

#### Linking tokens to assets

Interpreting which indexed tokens represent "assets" can be very specific to the goals of a particular network and use case. For the simple case where you are *only* indexing (recording things that have happened on the blockchain), the task here is suitable to create an asset in the asset model for every token found.

#### Task definition

Use **Asset manager** to create a new task named `indexer_erc1155` (or with a name of your choosing). From the **Builder** panel, choose the `<>` button to enter the **code** view, and paste the task definition below. Edit as needed for your use case, then click **Save version** to save it.

```
steps:  - name: format_input    type: jsonata_template    options:      template: |-        (          $protocolIds := $exists(input.blockchainEvent.output.id) ?            [input.blockchainEvent.protocolId] :            $map(input.blockchainEvent.output.ids, function($v, $i, $a) {              input.blockchainEvent.protocolId & "/" & $pad($string($i), -5, "0")            });          {            "operator": input.blockchainEvent.output.operator,            "from": input.blockchainEvent.output.from,            "to": input.blockchainEvent.output.to,            "tokenIds": $exists(input.blockchainEvent.output.id) ?              [input.blockchainEvent.output.id] : input.blockchainEvent.output.ids,            "values": $exists(input.blockchainEvent.output.value) ?              [input.blockchainEvent.output.value] : input.blockchainEvent.output.values,            "protocolIds": $protocolIds,            "protocolIdsSafe": $map($protocolIds, function($v, $i, $a) {              $replace($v, "/", "_")            })          }        )    stopCondition: |-      $not(          input.blockchainEvent.info.signature = "TransferSingle(address,address,address,uint256,uint256)" or          input.blockchainEvent.info.signature = "TransferBatch(address,address,address,uint256[],uint256[])"      )  - name: naming    type: jsonata_template    options:      template: |-        {          "nft": $map(steps.format_input.data.tokenIds, function($v, $i, $a) {            $v          })[],          "nftQualified": $map(steps.format_input.data.tokenIds, function($v, $i, $a) {            input.blockchainEvent.info.address & "/" & $v          })[],          "activity": $map(steps.format_input.data.tokenIds, function($v, $i, $a) {            "nft-" & input.blockchainEvent.info.address & "-" & $v          })[]        }  - name: transfer_upsert    type: data_model_update    dynamicOptions:      addresses: |-        [          {            "updateType": "create_or_ignore",            "address": input.blockchainEvent.info.address,            "contract": true          },          {            "updateType": "create_or_ignore",            "address": steps.format_input.data.from          },          {            "updateType": "create_or_ignore",            "address": steps.format_input.data.to          }        ]      activities: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          {            "updateType": "create_or_ignore",            "name": steps.naming.data.activity[$i]          }        })[]      nfts: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          {            "updateType": "create_or_ignore",            "name": steps.naming.data.nft[$i],            "standard": "ERC-1155",            "address": input.blockchainEvent.info.address,            "tokenIndex": $string($v),            "firefly": {              "namespace": input.blockchainEvent.namespace            }          }        })[]      transfers: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          {            "updateType": "create_or_replace",            "protocolId": steps.format_input.data.protocolIds[$i],            "signer": steps.format_input.data.operator,            "from": steps.format_input.data.from,            "to": steps.format_input.data.to,            "amount": steps.format_input.data.values[$i],            "transactionHash": input.blockchainEvent.info.transactionHash,            "parent": {              "type": "nft",              "ref": steps.naming.data.nftQualified[$i]            },            "firefly": {              "namespace": input.blockchainEvent.namespace            },            "info": {              "blockNumber": input.blockchainEvent.info.blockNumber            }          }        })[]      events: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          [            {              "updateType": "create_or_ignore",              "name": "initialized",              "activity": steps.naming.data.activity[$i],              "parent": {                "type": "nft",                "ref": steps.naming.data.nftQualified[$i]              },              "info": {                "address": input.blockchainEvent.info.address,                "blockNumber": input.blockchainEvent.info.blockNumber,                "transactionHash": input.blockchainEvent.info.transactionHash              }            },            {              "updateType": "create_or_replace",              "name": "transfer-" & steps.format_input.data.protocolIdsSafe[$i],              "activity": steps.naming.data.activity[$i],              "parent": {                "type": "nft",                "ref": steps.naming.data.nftQualified[$i]              },              "info": {                "address": input.blockchainEvent.info.address,                "blockNumber": input.blockchainEvent.info.blockNumber,                "protocolId": steps.format_input.data.protocolIds[$i],                "transactionHash": input.blockchainEvent.info.transactionHash,                "tokenIndex": $string($v)              }            }          ]        })[].*  # Simple linkage to create an asset for every NFT indexed  - name: link_asset    type: data_model_update    dynamicOptions:      collections: |-        [{            "updateType": "create_or_ignore",            "name": input.blockchainEvent.info.address        }]      assets: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          {            "updateType": "create_or_ignore",            "name": "nft_" & input.blockchainEvent.info.address & "_" & $string($v),            "collection": input.blockchainEvent.info.address          }        })[]      nfts: |-        $map(steps.format_input.data.tokenIds, function($v, $i, $a) {          {            "updateType": "update_only",            "name": steps.naming.data.nft[$i],            "address": input.blockchainEvent.info.address,            "asset": "nft_" & input.blockchainEvent.info.address & "_" & $string($v)          }        })[]exampleInput: >-  {      "id": "c16a2c5c-da05-4059-83c9-996867628400",      "source": "ethereum",      "namespace": "firefly1",      "name": "TransferSingle",      "listener": "6d0c41c5-0bd2-4d28-bc7a-152f02e1b03e",      "protocolId": "000000051549/000000/000000",      "output": {          "from": "0x0000000000000000000000000000000000000000",          "id": "0",          "operator": "0x28edbdf2fda707d6a98192b1c90170ef2343c92f",          "to": "0x28edbdf2fda707d6a98192b1c90170ef2343c92f",          "value": "1000"      },      "info": {          "address": "0x2e4d41c7026cfcfea220b0ad1b597f660248ed64",          "blockHash": "0xe3001dbb0978e6c6d09bf81b67d988f56d4be3895aace0bc5f5d757be863d557",          "blockNumber": "51549",          "listenerId": "018ff432-3fb4-27e1-907e-fecf0e75ebd3",          "listenerName": "ff-sub-firefly1-6d0c41c5-0bd2-4d28-bc7a-152f02e1b03e",          "logIndex": "0",          "removed": false,          "signature": "TransferSingle(address,address,address,uint256,uint256)",          "streamId": "018fed0a-c133-51f3-567c-fb7adfcfb25f",          "subId": "018ff432-3fb4-27e1-907e-fecf0e75ebd3",          "timestamp": "2024-06-07T19:30:35Z",          "topics": [              "0xc3d58168c5ae7397731d063d5bbf3d657854427343f4c083240f7aacaa2d0f62",              "0x00000000000000000000000028edbdf2fda707d6a98192b1c90170ef2343c92f",              "0x0000000000000000000000000000000000000000000000000000000000000000",              "0x00000000000000000000000028edbdf2fda707d6a98192b1c90170ef2343c92f"          ],          "transactionHash": "0x6041a9fadcbb490be884bcc214ae718e0af267e70cf2fe8f1ec2e8b334c1111d",          "transactionIndex": "0"      },      "timestamp": "2024-06-07T19:30:35Z",      "tx": {          "blockchainId": "0x6041a9fadcbb490be884bcc214ae718e0af267e70cf2fe8f1ec2e8b334c1111d"      }  }
```

### Create the FireFly listener[​](./index.md#create-the-firefly-listener "Direct link to Create the FireFly listener")

Create a FireFly listener to listen for the relevant blockchain events and trigger the indexing task.

To create the FireFly listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **FireFly** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **erc1155_listener**
- Invoke task:
- Select task: Select the `indexer_erc1155` task
- Select version: Can be left blank to always run the newest version of the task
- Subscribe to events
- FireFly service: Select the FireFly service used to deploy the smart contract
- Event type: Select **Blockchain events**
- Smart contract manager: Select the smart contract manager where the ERC-1155 smart contract was built and deployed
- Contract addresses: Select **Any address** (or specify one or more contract addresses to be indexed)
- Select build: Select the build that built the smart contract before it was deployed
- ABI events: These can be left as the default list of events that the built smart contract emits

Once finalized, click **Create** to create the listener.

The listener will take a few moments to have a **Started** status. The listener will start listening to all the blockchain events for the deployed smart contract and every event will result in an invocation of the associated task.

### Create helper task for token URI lookup[​](./index.md#create-helper-task-for-token-uri-lookup "Direct link to Create helper task for token URI lookup")

The indexer task above writes an event named "initialized" exactly once for each NFT indexed. This event can be used as a trigger to perform additional asynchronous work to enrich the indexed NFT. One practical use of this pattern is to look up the token URI for each NFT the first time it is encountered.

#### Contract compatibility

ERC-1155 defines an optional "metadata extension," which includes a queryable metadata URI associated with each token. Often this URI is an important piece of data to be recorded, and points to additional metadata, images, etc associated with the token (generally stored off-chain in IPFS or similar). However, this URI is not emitted in any (standard) events - the only way to discover a token's URI is to query the smart contract directly. This task can perform that query, in order to look up an NFT's URI.

When invoked with suitable inputs, this task will query the `uri()` method of the smart contract, and will update the URI field on the indexed NFT in the data model.

If your contract does not implement `uri()`, or you do not care to index token URIs, you may omit this extra task and its corresponding listener below.

> Note: The ERC-1155 standard also defines a `URI()` event, which *may* be omitted when a token URI is set or changed. The OpenZeppelin samples do not utilize this event at all (for reasons detailed in the contract code), so it is not handled in this recipe. If you choose to utilize this event in an ERC-1155 contract, it would be appropriate for that event to trigger a FireFly listener which performs similar querying logic to the task shown here.

#### Task definition

Use **Asset manager** to create a new task named `indexer_erc1155_query_uri` (or with a name of your choosing), and paste in the task definition below.

```
steps:  - name: query_nft    type: data_model_query    dynamicOptions:      nfts:        equal:          - field: "'id'"            value: input.parent.ref    stopCondition: steps.query_nft.data.nfts.count = 0  - name: alias    type: jsonata_template    options:      template: |        {            "nft": steps.query_nft.data.nfts.items[0]        }  - name: query_uri    type: firefly_request    options:      bodyJSONEncoding: json      method: POST      path: contracts/query    dynamicOptions:      namespace: steps.alias.data.nft.firefly.namespace      body: |-        {          "input": {            "id": steps.alias.data.nft.tokenIndex          },          "location": {            "address": steps.alias.data.nft.address          },          "options": {            "blockNumber": input.info.blockNumber          },          "method": {            "name": "uri",            "params": [              {                "name": "id",                "schema": {                  "oneOf": [                    {                      "type": "string"                    },                    {                      "type": "integer"                    }                  ],                  "details": {                    "type": "uint256",                    "internalType": "uint256"                  }                }              }            ],            "returns": [              {                "name": "",                "schema": {                  "type": "string",                  "details": {                    "type": "string",                    "internalType": "string"                  }                }              }            ],            "details": {              "stateMutability": "view"            }          }        }    stopCondition: $not($exists(steps.query_uri.data.output))  - name: format_uri    type: javascript    options:      function: >-        const uri = steps.query_uri.data.output.replaceAll("{id}", steps.alias.data.nft.tokenIndex);        const uriSafe = uri.replace(/^ipfs:\/\//, "").replaceAll(/[^a-zA-Z0-9]+/g, "_");        return { uri, uriSafe };  - name: update_nft    type: data_model_update    dynamicOptions:      nfts: |-        [{            "updateType": "update_only",            "id": steps.alias.data.nft.id,            "uri": steps.format_uri.data.uri        }]      activities: |-        steps.format_uri.data.uriSafe ? [{            "updateType": "create_or_update",            "name": "nfturi-" & steps.format_uri.data.uriSafe,            "labels": {              "address": steps.alias.data.nft.address,              "nft": steps.alias.data.nft.name            }        }] : []      events: |-        steps.format_uri.data.uriSafe ? [{            "updateType": "create_or_replace",            "name": "nft-info",            "activity": "nfturi-" & steps.format_uri.data.uriSafe,            "parent": {              "type": "nft",              "ref": steps.alias.data.nft.id            },            "info": {              "uri": steps.format_uri.data.uri            }        }] : []exampleInput: >-  {    "id": "aev:gin4qy73t7",    "info": {      "address": "0xdbc567ebbd5426cc33e6d508c289c23571d4e82a",      "blockNumber": "1973",      "transactionHash": "0xc83beb3b5ca517b70da3eb3223e32c498eca415897f26be7aa9395be1381dafe"    },    "name": "initialized",    "asset": "ast:rdtpp9x53o",    "topic": "nft-0xdbc567ebbd5426cc33e6d508c289c23571d4e82a-4/initialized",    "parent": {      "ref": "ant:v916ffkglp",      "type": "nft"    },    "created": "2024-06-17T21:47:10.325215911Z",    "updated": "2024-06-17T21:47:10.325215911Z",    "activity": "act:gmf8bwizir",    "sequence": 73  }
```

### Create the data model listener[​](./index.md#create-the-data-model-listener "Direct link to Create the data model listener")

Finally, you must create a data model listener to listen for the "initialized" events from the indexer task, and trigger the URI query task.

To create the listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **Data model** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **indexer_erc1155_query_uri**
- Invoke task:
- Select task: Select the `indexer_erc1155_query_uri` task
- Select version: Can be left blank to always run the newest version of the task
- Advanced:
- Error handling: Choose "Block"
- Topic filter: Enter `nft-.*\/initialized`

Once finalized, click **Create** to create the listener.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You now have a functional system to listen for relevant blockchain events from an ERC-1155 contract and map them into the asset manager data model.

To verify, use the contract API to mint some tokens. If everything was configured correctly, the new NFTs should be viewable under **NFTs** in the **Indexing** section. If you used the simple asset linking logic above, the new assets should also be viewable under **Assets** in the **Asset model**. You can explore the additional pages linked from these items to see a record of **Events**, **Transfers**, and **Balance changes**.
