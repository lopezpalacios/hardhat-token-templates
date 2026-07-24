---
title: "Data orchestration"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/dataorchestration
scraped_at: 2026-07-23T15:55:42.298Z
---

# Data orchestration

The Kaleido platform provides features for the storage and management of private data.

## Data Storage[​](./index.md#data-storage "Direct link to Data Storage")

The platform is configured with a cloud storage account for file and blob data, as well as a relational database management system (RDBMS) for storage of structured/relational data.

A secure and isolated partition of this storage is allocated to each service instance.

All data uploaded to the platform via the Hyperledger FireFly Data API is private by default.

Data is only shared outside of the instance, if an explicit action is taken to [publish](./index.md#publishing-data-to-ipfs) or [exchange](./index.md#private-data-exchange) that data.

## Hyperledger FireFly Data API[​](./index.md#hyperledger-firefly-data-api "Direct link to Hyperledger FireFly Data API")

The primary way to upload, navigate and download private data is through the Hyperledger FireFly API.

UI panels are provided in the FireFly service for query and navigation of this data.

Read more about the two key API resources for data here:

- [Data](https://hyperledger.github.io/firefly/latest/reference/types/data/) resource
- A unique reference to a set of business data stored on the platform
- Can reference structured JSON and/or unstructured blob/file data
- Provides access to download the original data
- Automatically generates hashes of the uploaded data
- Provides a path-separated `name` for navigation, similar to a file-system
- [Datatype](https://hyperledger.github.io/firefly/latest/reference/types/datatype/) resource
- A schema for validation of structured data
- Currently JSON Schema is supported for validation

### Structured Data (JSON)[​](./index.md#structured-data-json "Direct link to Structured Data (JSON)")

JSON formatted data of up to 1MB in size can be stored directly in the relational database associated with the Hyperledger FireFly instance. This is set in the `value` field of the `data` resource.

JSON structured data can be validated against a JSON Schema, using a [Datatype](https://hyperledger.github.io/firefly/latest/reference/types/datatype/).

Data that does not conform to the datatype is not accepted into the system locally, or from other members of a multi-party system.

### Unstructured Data (Blobs / Files)[​](./index.md#unstructured-data-blobs--files "Direct link to Unstructured Data (Blobs / Files)")

Large binary data payloads are stored separately in cloud blob storage.

The data is managed by a [Private data manager](../privatedata/index.md) service, which manages the connection to the cloud storage and optionally provides facilities for data exchange.

Unstructured data is uploaded using a `multipart/form-data` payload to the `/data` resource.

#### Metadata and Filenames[​](./index.md#metadata-and-filenames "Direct link to Metadata and Filenames")

Each binary `blob` uploaded in a `data` resource can also have structured JSON `metadata` associated with it.

This data is stored in the `value` of the `data` element, identically to if only structured JSON data had been uploaded.

In the `multipart/form-data` payload to the `/data` resource, you can specify the `autometa` field to automatically generate a `filename` and `size` for each file you upload.

You can also specify `metadata` and include in-line JSON formatted data to be stored alongside the file.

> Make sure you add all form fields to your `FormData` before the binary file.

## Publishing data to IPFS[​](./index.md#publishing-data-to-ipfs "Direct link to Publishing data to IPFS")

The Kaleido platform allows you to connect an Interplanetary File System (IPFS) network to each Hyperledger FireFly service.

This can be either:

**Private IPFS network**

- Data is distributed using a private encryption key only known to the nodes in the network
- Allow permissioned distribution of data between members of a multi-party system / data-sharing network
- Kaleido provides offerings for resilient, scalable, hosted private IPFS networks

**Public IPFS network**

- Data is published to a set of nodes that make that data available to any other node in the public IPFS ecosystem
- Data is only distributed to remote nodes on download
- As the originator of data, you are responsible for maintaining enough copies of that data on IPFS nodes to ensure data availability
- Kaleido provides offerings for resilient, scalable clusters of IPFS nodes, connected to the public IPFS network

Read more about utilizing IPFS nodes on Kaleido [here](../../../../chain-infrastructure/ipfsnodes/overview/index.md)

## Pinning data to Smart Contract operations[​](./index.md#pinning-data-to-smart-contract-operations "Direct link to Pinning data to Smart Contract operations")

An extremely common activity with Enterprise Blockchain applications, is to associate data to a blockchain by *content*.

This involves generating a `hash` of the data, which is a fixed-length summary of the data, that can be reliably reproduced by anybody with a copy of the data using the same algorithm.

Hyperledger FireFly automatically provides you a SHA-256 Hash of each `data` item you upload.

If you publish the data to IPFS, you also get an IPFS content reference as mentioned above (a slightly more sophisticated construct than a hash, that includes details of how the data was broken down into chunks as well as the hashing algorithm used).

This hash/content-reference can be passed to any smart contract function via the Hyperleger FireFly REST APIs that are generated for each Smart Contract.

Other organizations / applications connected to other nodes on the same blockchain might also submit transactions referring to off-chain data by `hash`. These applications might or might not be using Hyperledger FireFly, or other direct connectivity to the blockchain via other nodes in the network.

Regardless of how the transactions are submitted, the hashes of the data should be emitted in events emitted by the Smart Contract, and you can configured Event Stream Listeners in Hyperledger FireFly to listen to the events.

Then you can build a *deterministically ordered* set of blockchain events that are correlated between on-chain logic, and off-chain data.

The data itself can be shared between the parties involved in the business transaction at appropriate stages, with appropriate levels of privacy.

Some data might be shared via IPFS, other data might be shared out-of-band via private data exchange.

## Private Data Exchange[​](./index.md#private-data-exchange "Direct link to Private Data Exchange")

When exchanging pinned data privately there are additional considerations that need to be factored in:

1. Knowing the identity of who you are sharing data with
2. Transporting the data securely to those other parties
3. Handling the arrival of the private data out-of-order from the blockchain transaction

These three challenges are all solved with the *optional* [Multi-party System](https://hyperledger.github.io/firefly/latest/overview/multiparty/) features of Hyperledger FireFly.

By joining multiple FireFly services together, on one or more FireFly runtime nodes (which can be multi-tenant or single tenant), you can build complex multi-party business workflows with a mixture of on-chain smart contract backed logic, and off-chain private data backed logic.

The use of robust and standardized open source middleware for this task greatly minimizes the amount of complex data orchestration logic that needs to be written as part of your enterprise decentralized application (DApp).

### Privacy groups[​](./index.md#privacy-groups "Direct link to Privacy groups")

Secure data exchange and message ordering without leakage of confidentiality, are handled by Hyperledger FireFly with an open implementation of a well proven blockchain construct - [Privacy Groups](https://hyperledger.github.io/firefly/latest/reference/types/group/).

A privacy group provides a scope for an ordered set of communications that include both an on-chain and off-chain part, within a single group of parties involved in the business transaction.

Very importantly, every member of the group knows that they have received every on-chain and off-chain data exchange within that group, in exactly the same order backed by the blockchain.

This powerful construct in isolation allows very powerful multi-party business workflows to operate in a decentralized way, with a proven (or "deterministic") outcome that is irrefutable by any individual party in the workflow.

This allows a much faster time to settlement of business transactions than traditional API-to-API approaches to business workflow in pre-blockchain business networks.

It also significantly reduces the need for complex compensation logic to handle error scenarios occurring from missed/duplicated/concurrent message exchanges between enterprises. Without a single source of truth of ordering these have an ambiguous outcome.

## Learn more[​](./index.md#learn-more "Direct link to Learn more")

The [Event Bus](https://hyperledger.github.io/firefly/latest/reference/events/) reference section of the Hyperledger FireFly documentation is a great starting point to learn how to build an event-driven application that uses blockchain events, alongside off-chain data.
