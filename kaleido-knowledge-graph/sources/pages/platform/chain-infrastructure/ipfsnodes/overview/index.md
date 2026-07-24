---
title: "Overview"
source: https://docs.kaleido.io/platform/chain-infrastructure/ipfsnodes/overview
scraped_at: 2026-07-23T16:09:12.195Z
---

# Overview

### Introduction[​](./index.md#introduction "Direct link to Introduction")

Interplanetary file system (IPFS) nodes leverage a peer-to-peer file sharing protocol and present a decentralized, censorship resistant mechanism for storing large files and data structures off-chain. Shared and randomly disseminated upon upload, files can be referenced by one or more hashes rather than including them in their entirety on the chain.

When a IPFS node is created it is defined as part of a network. It will be configured with connectivity details to all other nodes in that network. Every node in the network is using the same swarm key as other nodes in the network. However each node can be configured with custom options such as the IPFS profile.

### Why IPFS on Kaleido?[​](./index.md#why-ipfs-on-kaleido "Direct link to Why IPFS on Kaleido?")

IPFS, in a similar manner to blockchain, addresses the issue of central server data ownership by dispersing file contents across multiple nodes. This peer-to-peer file sharing technique removes the possibility of censorship or unilateral deletion, because no single party owns or controls the data once it has been uploaded to the network. In fact, if a user chooses to “pin” a file to one or more of their IPFS nodes, the file will always be available for themselves and the entirety of the network to retrieve.

The IPFS user interface provides a clean and simple experience for uploading, retrieving and viewing files. Upon upload, files are carved into 256kb shards, designated with a unique identifying hash and randomly disseminated to various nodes in the network. Files can then be immediately retrieved and inspected by simply referencing the corresponding hash. This combination of distributed computing and content-based addressing (as opposed to location-based addressing) makes IPFS both highly-performant and reliably persistent. As such, IPFS can serve as a trusted data store for high memory files (e.g. images and multi-page contracts) with the blockchain layer needing only a reference to the hash.

Kaleido provides IPFS nodes for private and public IPFS networks. Private IPFS networks can have their access scoped to their multiparty networks running on Kaleido. Public IPFS network access is most commonly leveraged for use cases connecting into public blockchain networks, where the pinned data is intended and required to be accessible to anyone.

### Using IPFS on Kaleido[​](./index.md#using-ipfs-on-kaleido "Direct link to Using IPFS on Kaleido")

There are two endpoints that are exposed in the configuration section of the IPFS service for programmatic access:

1. **The API**: The IPFS API supports a wide range of IPFS operations, the most common of which is adding data to the IPFS node.
2. **The Gateway**: Allows easy access to retrive data from your IPFS node - this is the most commonly used endpoint for GETs on your IPFS service.

The syntax for the two most common actions, adding data and retrieving data, are below:

- Adding Data using the API:

```
POST (base url for the service)/api/api/v0/add
```

- Retrieving Data using the Gateway:

```
GET (base url for the service)/gateway/ipfs/(cid)
```

### IPFS and FireFly[​](./index.md#ipfs-and-firefly "Direct link to IPFS and FireFly")

IPFS services can be optionally linked to [FireFly services](../../../web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md) to serve as a public data store for relevant data. FireFly primarily relies on IPFS for two core functions:

1. **Publishing Data Objects**: Adds an existing FireFly data object to IPFS and returns the hash for subsequent lookups.
2. **Broadcasting Data Objects to a FireFly Network**: Notifies all members of a FireFLy multiparty network that a new data object exists in IPFS, along with the hash for lookup and other arbitrary metadata.
