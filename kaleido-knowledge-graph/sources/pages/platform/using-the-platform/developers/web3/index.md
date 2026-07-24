---
title: "Web3 (JSON/RPC) libraries"
source: https://docs.kaleido.io/platform/using-the-platform/developers/web3
scraped_at: 2026-07-23T16:09:32.776Z
---

# Web3 (JSON/RPC) libraries

[JSON/RPC](https://github.com/ethereum/execution-apis) is the native communications protocol for Ethereum blockchain nodes. JSON/RPC contains a suite of low-level commands that can be sent to a node, over communications protocols including HTTPS and WebSockets.

## Web3 thick client libraries[​](./index.md#web3-thick-client-libraries "Direct link to Web3 thick client libraries")

JSON/RPC communications are complex, dealing with binary Recursive Length Prefix (RLP) encoded payloads generated according to an Application Binary Interface (ABI) of the methods on a smart contract. To sign and submit a transaction takes many individual calls - including asynchronously polling until the transactions are mined into blocks.

So decentralized application (Dapp) developers seldom program directly to the JSON/RPC APIs themselves.

A Web3 thick code library handle the low-level interface, and let you build an application layer on top of the simpler programming API provided by that library - once you've taught them about your smart contract ABI. These libraries can be embedded into the application tier, and are available for the majority of popular programming languages.

Many web3 libraries are compact enough to embed into a web browser or mobile device, to allow a wallet to be co-located with the end-user application - a common practice for Dapps developed for the public Ethereum network. However, in Enterprise Ethereum applications it is much more common to see the transaction signing tier hosted behind a layer of standard API security, using organization managed keys to perform the signing.

> See [Smart contract management](../../../web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) and [Transaction management](../../../web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md) where the platform provides this application tier pre-built according to best practice, and hosted in a scalable and reliable way.

## Web3 sample links[​](./index.md#web3-sample-links "Direct link to Web3 sample links")

Here are direct links to the samples, which include supplying the secure application credentials required to access a Kaleido managed Ethereum node.

- [Web3.js](https://github.com/kaleido-io/kaleido-examples/tree/master/javascript/web3js) for Javascript
- [Ethers.js](https://github.com/kaleido-io/kaleido-examples/tree/master/javascript/ethers) for Javascript
- [Web3j](https://github.com/kaleido-io/kaleido-examples/tree/master/java/webj) - for Java
- [Nethereum](https://github.com/kaleido-io/kaleido-examples/tree/master/c%23/nethereum) - for Microsoft .NET / C#
- [Web3.py](https://github.com/kaleido-io/kaleido-examples/tree/master/python/web3py) - for Python
