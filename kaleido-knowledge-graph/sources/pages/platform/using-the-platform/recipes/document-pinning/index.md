---
title: "Document pinning"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/document-pinning
scraped_at: 2026-07-23T15:54:34.220Z
---

# Document pinning

Store on-chain evidence related to a piece of data or a digital file.

![document pinning](../../../../../assets/docs.kaleido.io/platform/assets/images/document-pinning-7d48ab7967a5e3f41bc0137344c5f185.png)

- Store a document in a secure off-chain storage location.
- Compute a cryptographic hash of the document contents and record it on-chain.
- Any party with access to the storage location can look up a document via the identifier recorded on-chain.
- Any party holding the document can re-compute the document hash and verify it against the blockchain record to prove authorship and validity.

<details>
<summary>Good for</summary>

- Reducing storage and gas costs on smart contracts
- Privacy controls where access control for off-chain storage can be finer grained than access control to the blockchain itself
- Audit trail

</details>

<details>
<summary>Works well with</summary>

- Non fungible tokens
- Security tokens
- Private messaging

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Data storage system with content based addressing

</details>

<details>
<summary>Consider alternatives if</summary>

- Data relating to the contract is small in size and is intended to be readable by all parties with access to the blockchain

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Store a document in a secure off-chain storage location.
- Compute a cryptographic hash of the document contents and record it on-chain.
- Any party with access to the storage location can look up a document via the identifier recorded on-chain.
- Any party holding the document can re-compute the document hash and verify it against the blockchain record to prove authorship and validity.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

In blockchain-backed applications, it's frequently necessary to use a combination of on- and off-chain storage of data. Off-chain storage is much more efficient for storing large amounts of data, and for controlling the privacy and visibility of that data. However, by linking this data to a blockchain smart contract, its existence and authenticity can be proven by comparison with the blockchain ledger.

##### Data storage options

Some examples of where documents and data may be stored:

- **[IPFS](https://ipfs.tech/)** is frequently paired with blockchain networks, and is a good choice for storing data that should be visible to the world, *or* to all of the network operators in a particular permissioned network. IPFS nodes form a peer-to-peer network. Each piece of data uploaded to an IPFS node will receive a unique content identifier (CID) based on a hash of the data, and then will be stored and replicated to other IPFS peers.
- **[Hyperledger FireFly](https://hyperledger.github.io/firefly/latest/reference/types/data/)** provides flexible options for private data storage. Simple text/JSON values are stored in a database such as PostgreSQL, while blob/binary data is stored via the Data Exchange service in cloud storage such as Amazon S3. Both are configurable via the plugin architecture, and can be extended with features for selectively sharing and disclosing data to other members of a network.
- Other locations, such as existing databases and cloud storage accounts, can also be viable for off-chain storage.

In general, the data storage implementation needs to meet only two requirements:

- Each document or piece of data should be stored alongside a unique, verifiable identifier derived from its contents (such as a cryptographic hash, detailed below). It should be possible to efficiently look up any item using such an identifier.
- It should define a naming scheme for describing a stored item, usually in the form of a URI, which distinguishes it from data stored elsewhere. For instance, IPFS typically uses the scheme `ipfs://<cid>`, and Hyperledger FireFly often uses `firefly://data/<hash>`.

##### Pinning options

Pinning a document to the blockchain is almost always done by computing a one-way cryptographic hash of the document contents (such as [SHA-256](https://en.wikipedia.org/wiki/SHA-2)) and then storing that hash via a blockchain transaction (often alongside some other identifying information).

Some common examples of token standards that use this pattern:

- [ERC-721](https://eips.ethereum.org/EIPS/eip-721) includes an optional (but very frequently implemented) "metadata extension" which allows each NFT to be tied to a token URI. This token URI generally contains a reference to a JSON file (stored in IPFS or similar off-chain storage) containing additional metadata about the NFT and what it represents. The metadata JSON file may in turn contain additional references to other off-chain pieces of data.
- [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) includes an optional `ERC1155Metadata_URI` extension which has nearly identical semantics to ERC-721 URIs.
- [ERC-1400](https://github.com/ethereum/eips/issues/1411) (and precursor [ERC-1643](https://github.com/ethereum/EIPs/issues/1643)) includes a `setDocument` method for recording the hash and URI of one or more off-chain documents related to the token.

However, document pinning is not restricted to usage with tokens. Any smart contract can leverage this pattern by storing a hash and/or URI that references a document stored elsewhere.

## Usage[​](./index.md#usage "Direct link to Usage")

### Example: ERC-721[​](./index.md#example-erc-721 "Direct link to Example: ERC-721")

See the [NFT Creation](../nft-creation/index.md) recipe for examples of tasks that initialize valid ERC-721 metadata, store it via Hyperledger FireFly, then publish it to IPFS and reference it via ERC-721 token URI.

### Example: ERC-1400[​](./index.md#example-erc-1400 "Direct link to Example: ERC-1400")

Begin by deploying an ERC-1400 smart contract and creating a contract API in FireFly.

Upload a document as a data item in FireFly.

Create a task using the definition below. Invoke the task by passing the data ID of the uploaded document, along with other suitable parameters as laid out in the task example input. The task will create an asset to represent the bond (if one does not exist), upload the document from FireFly to IPFS, invoke the `setDocument` method of ERC-1400, and update the asset manager data model to show the document attached to the asset.

```
steps:  - name: format_input    type: javascript    options:      function: >-        {            if (input.documentRole.length > 32) throw new Error('Role name too long');            const encoded = Buffer.from(input.documentRole).toString('hex');            return { roleBytes: '0x' + encoded.padStart(64, '0') };        }  - name: publish_document    type: firefly_request    options:      bodyJSONEncoding: json      method: POST      body: {}    dynamicOptions:      namespace: input.namespace      path: '"data/" & input.dataId & "/blob/publish"'  - name: uri_result    type: jsonata_template    options:      template: |-        {          "uri": "ipfs://" & steps.publish_document.data.blob.public        }  - name: set_document    type: firefly_request    options:      bodyJSONEncoding: json      method: POST    dynamicOptions:      namespace: input.namespace      path: '"apis/" & input.apiName & "/invoke/setDocument"'      body: |-        {          "input": {            "_docName": steps.format_input.data.roleBytes,            "_documentHash": steps.publish_document.data.hash,            "_uri": steps.uri_result.data.uri          },          "key": input.signingKey        }  - name: update_model    type: data_model_update    dynamicOptions:      assets: |-        [{            "updateType": "create_or_ignore",            "name": input.asset        }]      data: |-        [{            "updateType": "create_or_replace",            "name": steps.publish_document.data.hash,            "role": input.documentRole,            "uri": steps.uri_result.data.uri,            "firefly": {              "namespace": input.namespace,              "data": steps.publish_document.data.id            }        }]      activities: |-        [{            "updateType": "create_or_ignore",            "name": "asset-" & input.asset        }]      events: |-        [{            "updateType": "create_or_replace",            "name": "set-document-" & steps.publish_document.data.hash,            "activity": "asset-" & input.asset,            "parent": {                "type": "asset",                "ref": input.asset            },            "info": {              "uri": steps.uri_result.data.uri            }        }]exampleInput: |-  {      "namespace": "firefly1",      "apiName": "bond1",      "signingKey": "0x3ea450674fcfb37ff53bd620311f0073070bfeab",      "dataId": "0d782fef-b1d2-4870-ad14-335184b26e9d",      "asset": "bond1",      "documentRole": "prospectus"  }
```

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

Document pinning is a common practice, and can take many forms. The examples here provide a starter for various methods of attaching an off-chain document to a token-based smart contract.

After executing one of these examples, your asset manager data model will reflect an **Asset** with one or more **Data** items attached. From here, you can provide ways to download the data or cross-check its hash with other sources in order to verify an asset's authenticity.
