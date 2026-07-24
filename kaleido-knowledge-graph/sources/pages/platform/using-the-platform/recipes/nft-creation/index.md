---
title: "NFT minting"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/nft-creation
scraped_at: 2026-07-23T16:09:50.224Z
---

# NFT minting

Automate the generation of unique digital content at scale and assign ownership as non-fungible tokens.

![NFT Creation](../../../../../assets/docs.kaleido.io/platform/assets/images/nft-creation-445706aa98e1480b8581b40d9e5c6e0c.png)

- Digital content uploaded or generated via template
- Digital content published to shared storage system
- Digital content pinned on smart contract as a minted NFT
- NFT assigned to individual entity by association with ethereum address
- NFT ownership can be transferred or traded

<details>
<summary>Good for</summary>

- Recording ownership of unique digital content
- Recording ownership of digital record of real world asset
- Chain of custody

</details>

<details>
<summary>Works well with</summary>

- Identity mapping
- Auto fuelling
- Trusted bridge
- EIP-712 signing
- Asset indexer
- DvP

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Key management
- Smart contract management
- Private data management
- Shared storage

</details>

<details>
<summary>Variants</summary>

- Non-fungible vs fractionalisation
- Pre-issuance minting vs Mint on issuance vs Lazy minting

</details>

<details>
<summary>Consider alternatives if</summary>

- Assets are purely fungible in nature

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Create customizable tasks that demonstrate a variety of ways to generate NFT metadata and images.
- Link these tasks to an ERC-721 (or other standard) smart contract for minting the NFTs.
- Index the confirmed NFTs and link them back to the instructions used to generate them via the asset data model.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

NFTs are frequently associated with a payload of metadata and/or a unique image. This recipe provides a starting point for generating NFTs with metadata or images attached to them, and then minting them on a blockchain.

#### Co-requisites

Assuming you want to index NFTs into the asset model (in addition to creating them), you should also configure an indexer for your chosen token standard, such as an [ERC-721 Indexer](../indexing/erc721-indexing/index.md). This can be done before or after following the steps here, but it may be beneficial to understand and set up the indexer first.

## Usage[​](./index.md#usage "Direct link to Usage")

### Build and deploy contract[​](./index.md#build-and-deploy-contract "Direct link to Build and deploy contract")

Any NFT smart contract can be used, although [ERC-721](https://ethereum.org/en/developers/docs/standards/tokens/erc-721/) is the predominant choice. See the [ERC-721 Indexing](../indexing/erc721-indexing/index.md) recipe for starter instructions if you do not have a contract already.

Your contract should be built and deployed to your blockchain, and should have a contract API created in FireFly.

### Example 1: pre-made metadata[​](./index.md#example-1-pre-made-metadata "Direct link to Example 1: pre-made metadata")

You should create a task to initialize the blueprint for an NFT. This means creating an **asset** and **data** in the data model, which can be used as the inputs for a mint action.

This recipe includes two examples of NFT creation - the first (below) is a simple template with static JSON metadata, which can be specified when invoking the task.

Use **Asset manager** to create a new task named `action_nft_init_static` (or a name of your choosing). From the **Builder** panel, choose the `<>` button to enter the **code** view, and paste the task definition below. Edit as needed for your use case, then click **Save version** to save it.

```
steps:  - name: upload_metadata    type: firefly_request    options:      bodyJSONEncoding: json      path: data    dynamicOptions:      namespace: input.namespace      multipartBody: >        [          {            "name": "autometa",            "value": "true"          },          {            "name": "metadata",            "value": $string({              "name": "nfts/" & input.collectionName & "/" & input.name & "/metadata.json"            })          },          {            "name": "file",            "value": input.metadata,            "fileJSONEncoding": "json",            "filename": "metadata.json"          }        ]  - name: create_asset_and_metadata    type: data_model_update    dynamicOptions:      collections: |-        [{            "updateType": "create_or_ignore",            "name":  input.collectionName        }]      assets: |-        [{            "updateType": "create_or_ignore",            "name":  input.name,            "collection": input.collectionName,            "labels": {              "status": "created"            }        }]      data: |-        [{            "updateType": "create_or_replace",            "name": steps.upload_metadata.data.hash,            "role": "metadata",            "parent": {              "type": "asset",              "ref": input.name            },            "firefly": {              "namespace": input.namespace,              "data": steps.upload_metadata.data.id            }        }]exampleInput: |-  {      "name": "certificate-static",      "collectionName": "certificates",      "namespace": "firefly1",      "metadata": {}  }
```

### Example 2: dynamically generated metadata[​](./index.md#example-2-dynamically-generated-metadata "Direct link to Example 2: dynamically generated metadata")

The task below shows an alternate example of NFT creation. This utilizes a combination of JavaScript, third-party web tools, and image processing steps in order to generate a unique NFT image, then use that image in generating the JSON metadata.

```
steps:  - name: MakeBadgeColor    type: javascript    options:      function: >-        return {            RandomIconColor: `#${Math.floor(Math.random() * 16777215).toString(16)}`.padEnd(6, '0')        }  - name: FetchRandomName    type: http_request    options:      method: GET      url: https://randomuser.me/api/?nat=gb,us&noinfo&exc=gender,location,email,login,registered,dob,phone,cell,id,picture,nat    stopCondition: data.results.length != 1  - name: MakeSvgImage    type: ejs_template    contentType: image/svg    jsonEncoding: utf8    options:      template: >-        <svg width="717" height="717" viewBox="0 0 717 717" fill="none"        xmlns="http://www.w3.org/2000/svg">            <rect width="717" height="717" fill="#00346E" />            <rect x="184" y="128" width="348" height="460" rx="2" fill="white" />            <path d="M213 220H495" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 253H435" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 286H485" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 319H495" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 352H395" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 385H495" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 418H495" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 451H485" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 484H475" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 517H495" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <path d="M213 550H425" stroke="#E9E9E9" stroke-width="10" stroke-linecap="round" />            <text x="210" y="190" style={{font: 'bold 24px menlo'}} fill="black">                <%- steps.FetchRandomName.data.results[0].name.first %>                <%- steps.FetchRandomName.data.results[0].name.last %>            </text>            <path                d="M485 443L504.217 470.28L534.5 456.263L537.503 489.497L570.737 492.5L556.72 522.783L584 542L556.72 561.217L570.737 591.5L537.503 594.503L534.5 627.737L504.217 613.72L485 641L465.783 613.72L435.5 627.737L432.497 594.503L399.263 591.5L413.28 561.217L386 542L413.28 522.783L399.263 492.5L432.497 489.497L435.5 456.263L465.783 470.28L485 443Z"                fill="<%- steps.MakeBadgeColor.data.RandomIconColor %>" />            <path d="M516.069 511.5L473.75 554.876L453.927 536.085L440 550.02L473.75 582.75L530 525.431L516.069 511.5Z"                fill="white" />        </svg>  - name: ConvertNftImage    type: convert_image    contentType: image/png    jsonEncoding: base64    options:      inputFormat: svg      inputJSONEncoding: utf8      outputFormat: png      outputHeight: 960      outputWidth: 848    dynamicOptions:      input: steps.MakeSvgImage.data  - name: UploadImageToFireFly    type: firefly_request    options:      path: /data    dynamicOptions:      namespace: input.namespace      multipartBody: |-        [          {            "name": "autometa",            "value": "true"          },          {            "name": "metadata",            "value": "{\"name\": \"nfts/" & input.name & "/image.png\"}"          },          {            "name": "file",            "value": steps.ConvertNftImage.data,            "fileJSONEncoding": "base64",            "filename": input.name & ".png"          }        ]  - name: UploadImageToIPFS    type: firefly_request    dynamicOptions:      namespace: input.namespace      path: '"data/" & steps.UploadImageToFireFly.data.id & "/blob/publish"'  - name: MakeMetadataJson    type: jsonata_template    options:      template: >-        {          "image": "ipfs://" & steps.UploadImageToIPFS.data.blob.public,          "name": input.name,          "attributes": [            {              "trait_type": "BadgeColor",              "value": steps.MakeBadgeColor.data.RandomIconColor            },            {              "trait_type": "Name",              "value": steps.FetchRandomName.data.results[0].name.first & ' ' & steps.FetchRandomName.data.results[0].name.last            }          ]        }  - name: upload_metadata    type: firefly_request    options:      bodyJSONEncoding: json      path: data    dynamicOptions:      namespace: input.namespace      multipartBody: >        [          {            "name": "autometa",            "value": "true"          },          {            "name": "metadata",            "value": $string({              "name": "nfts/" & input.collectionName & "/" & input.name & "/metadata.json"            })          },          {            "name": "file",            "value": steps.MakeMetadataJson.data,            "fileJSONEncoding": "json",            "filename": "metadata.json"          }        ]  - name: create_asset_and_metadata    type: data_model_update    dynamicOptions:      collections: |-        [{            "updateType": "create_or_ignore",            "name":  input.collectionName        }]      assets: |-        [{            "updateType": "create_or_ignore",            "name":  input.name,            "collection": input.collectionName,            "labels": {              "status": "created"            }        }]      data: |-        [          {            "updateType": "create_or_replace",            "name": steps.upload_metadata.data.hash,            "role": "metadata",            "parent": {              "type": "asset",              "ref": input.name            },            "firefly": {              "namespace": input.namespace,              "data": steps.upload_metadata.data.id            }          },          {            "updateType": "create_or_replace",            "name": steps.UploadImageToFireFly.data.hash,            "role": "image",            "parent": {              "type": "asset",              "ref": input.name            },            "firefly": {              "namespace": input.namespace,              "data": steps.UploadImageToFireFly.data.id            }          }        ]exampleInput: |-  {      "name": "certificate-generated",      "collectionName": "certificates",      "namespace": "firefly1"  }
```

### Create mint task[​](./index.md#create-mint-task "Direct link to Create mint task")

This task reads an asset that was created by one of the prior tasks, and then invokes a contract API via FireFly to mint the NFT.

#### Contract compatibility

The task below assumes the "mint" method has a signature of the form `safeMint(address to, string memory uri)`. If your NFT contract uses a different method name or different parameter names, the task will require adjustment.

```
steps:  - name: query_asset    type: data_model_query    dynamicOptions:      assets:        equal:          - field: "'name'"            value: input.asset      data:        equal:          - field: "'asset'"            value: input.asset          - field: "'role'"            value: "'metadata'"    errorCondition: |-      steps.query_asset.data.data.count = 0 ? ("Metadata not found: " & input.asset) :      steps.query_asset.data.assets.count = 0 ? ("Asset not found: " & input.asset) :      false  - name: alias    type: jsonata_template    options:      template: |        {            "collection": steps.query_collection.data.collections.items[0],            "asset": steps.query_asset.data.assets.items[0],            "metadata": steps.query_asset.data.data.items[0]        }  - name: publish_metadata    type: firefly_request    options:      bodyJSONEncoding: json      method: POST      body: {}    dynamicOptions:      namespace: steps.alias.data.metadata.firefly.namespace      path: '"data/" & steps.alias.data.metadata.firefly.data & "/blob/publish"'  - name: uri_result    type: jsonata_template    options:      template: |-        {            "uri": "ipfs://" & steps.publish_metadata.data.blob.public,            "uriSafe": $replace(              steps.publish_metadata.data.blob.public,              /[^a-zA-Z0-9]+/, "_")        }  - name: mint_nft    type: firefly_request    options:      bodyJSONEncoding: json      method: POST    dynamicOptions:      namespace: steps.alias.data.metadata.firefly.namespace      path: '"apis/" & input.apiName & "/invoke/safeMint"'      body: >        {          "idempotencyKey": idempotencyKey,          "input": {            "to": input.to,            "uri": steps.uri_result.data.uri          },          "key": input.from        }  - name: update_model    type: data_model_update    dynamicOptions:      assets: |-        [{            "updateType": "create_or_update",            "name": input.asset,            "labels": {              "status": "minted"            }        }]      data: |-        [          {            "updateType": "update_only",            "id": steps.alias.data.metadata.id,            "uri": steps.uri_result.data.uri          }        ]      activities: |-        [          {            "updateType": "create_or_ignore",            "name": "asset-" & steps.alias.data.asset.name          },          {            "updateType": "create_or_update",            "name": "nfturi-" & steps.uri_result.data.uriSafe,            "labels": {              "asset": steps.alias.data.asset.name            }          }        ]      events: |-        [          {            "updateType": "create_or_replace",            "name": "request-mint",            "activity": "asset-" & steps.alias.data.asset.name,            "parent": {                "type": "asset",                "ref": steps.alias.data.asset.name            },            "info": {              "uri": "ipfs://" & steps.publish_metadata.data.blob.public            }          },          {            "updateType": "create_or_replace",            "name": "asset-info",            "activity": "nfturi-" & steps.uri_result.data.uriSafe,            "parent": {              "type": "asset",              "ref": steps.alias.data.asset.id            },            "info": {              "uri": steps.uri_result.data.uri            }          }        ]  - name: format_result    type: jsonata_template    options:      template: |-        {            "uri": "ipfs://" & steps.publish_metadata.data.blob.public,            "metadataId": steps.publish_metadata.data.id        }exampleInput: |-  {    "asset": "certificate-generated",    "apiName": "demonft",    "from": "0xcb4709958d7f649ec53d9ca0453b422294f37b1d",    "to": "0xcb4709958d7f649ec53d9ca0453b422294f37b1d"  }
```

### Create helper task to link NFTs with assets[​](./index.md#create-helper-task-to-link-nfts-with-assets "Direct link to Create helper task to link NFTs with assets")

This final task provides the bridge between the "asset modeling" steps in this recipe (which take place prior to minting the NFT) and the "blockchain indexing" steps of the [ERC-721 Indexing](../indexing/erc721-indexing/index.md) recipe. It will ensure that the indexed NFT (once confirmed on the blockchain) will be linked with the asset and data that were created beforehand.

> **IMPORTANT!**
>
> If you have used the indexing task from the ERC-721 indexing recipe, you should edit it now to *remove* the final two steps of the task, called `asset_naming` and `link_asset`. Save that modified task. If you do not complete this change, you will end up with duplicate assets and inconsistent naming.

Create the new task below and name it `indexer_erc721_link_asset` (or whatever you choose):

```
steps:  - name: query_activity    type: data_model_query    dynamicOptions:      activities:        equal:          - field: "'id'"            value: input.activity    stopCondition: |-      steps.query_activity.data.activities.count = 0 or      $not(        $exists(steps.query_activity.data.activities.items[0].labels.nft) and        $exists(steps.query_activity.data.activities.items[0].labels.address) and        $exists(steps.query_activity.data.activities.items[0].labels.asset)      )  - name: alias    type: jsonata_template    options:      template: |-        (          $activity := steps.query_activity.data.activities.items[0];          {            "asset": $activity.labels.asset,            "address": $activity.labels.address,            "nft": $activity.labels.nft          }        )  - name: link_nft    type: data_model_update    dynamicOptions:      nfts: |-        [{            "updateType": "update_only",            "address": steps.alias.data.address,            "name": steps.alias.data.nft,            "asset": steps.alias.data.asset        }]      activities: |-        [{            "updateType": "create_or_ignore",            "name": "asset-" & steps.alias.data.asset        }]      events: |-        [          {            "updateType": "create_or_ignore",            "name": "nftlink-" & steps.alias.data.address & "-" & steps.alias.data.nft,            "activity": "asset-" & steps.alias.data.asset,            "parent": {                "type": "asset",                "ref": steps.alias.data.asset            },            "info": {                "address": steps.alias.data.address,                "nft": steps.alias.data.nft            }          }        ]exampleInput: >-  {      "id": "aev:elmjkxyh7e",      "created": "2024-04-19T17:36:10.213797993Z",      "updated": "2024-04-19T17:36:10.213797993Z",      "name": "nft-info",      "info": {          "uri": "ipfs://QmRCceZi6Tc5BkhCCdbhALBdoBTrGC832n51o58PpSM7b3"      },      "parent": {          "type": "nft",          "ref": "ant:squ6kzdpej"      },      "topic": "nfturi-QmRCceZi6Tc5BkhCCdbhALBdoBTrGC832n51o58PpSM7b3/nft-info",      "activity": "act:o4epu80658",      "asset": "ast:41w9l603ys",      "sequence": 456  }
```

### Create the data model listener[​](./index.md#create-the-data-model-listener "Direct link to Create the data model listener")

Finally, you must create a data model listener to listen for the data model events from both the `action_nft_mint` task and the `erc721_indexer` task, and invoke the `indexer_erc721_link_asset` to aggregate them together.

To create the listener, select **Listeners** from the **Automation** section of the service navigation menu. Ensure the **Data model** type is selected, and click **Create listener**. Provide the following configuration:

- Name: **erc721_link_asset**
- Invoke task:
- Select task: Select the `indexer_erc721_link_asset` task
- Select version: Can be left blank to always run the newest version of the task
- Advanced:
- Error handling: Choose "Block"
- Topic filter: Enter `nfturi-.*` (this regex will match the events written by `action_nft_mint` and `erc721_indexer`)

Once finalized, click **Create** to create the listener.

### Create and view NFTs[​](./index.md#create-and-view-nfts "Direct link to Create and view NFTs")

Select one of the "init" **tasks** (either `action_nft_init_static` or `action_nft_init_generated`) and then select the **Builder** tab. Edit the example input to specify a collection and asset name of your choosing, and the name of a FireFly namespace. If using `action_nft_init_static`, you will also need to fill in metadata, which can be any JSON object. Once you have suitable inputs, click **Evaluate** to run the task and initialize a new NFT asset.

At this point, you should see a new **Asset** in the **Asset model** section, matching the name that you chose. It should have some **Data** attached, but is not yet an NFT because it has not been minted.

Next, open the `action_nft_mint` task and select the **Builder** tab. Edit the example input to fill in the name of the asset you initialized, along with valid wallet addresses for from/to, and the API name for your NFT contract API. Click **Evaluate** to run the task and mint the asset as an NFT.

If everything succeeds, the NFT should now be minted on the blockchain. Once it is confirmed, the `erc721_indexer` task should receive the blockchain events and create the NFT in the data model. Then the `indexer_erc721_link_asset` task should match the received NFT details with the asset that already exists (using the metadata URI to match them up).

If you view **Invocations** in the **Automation** section, you should see all of the indexing tasks that were triggered and then succeeded. If you view your **Asset** under the **Asset model**, you should see that it now has an **NFT** attached to it, in addition to the **Data** that was attached previously.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You now have the fundamentals of a basic NFT lifecycle - creation, minting, and indexing/linkage. From here, all aspects of the lifecycle can be customized as needed to create and mint any type of NFT.
