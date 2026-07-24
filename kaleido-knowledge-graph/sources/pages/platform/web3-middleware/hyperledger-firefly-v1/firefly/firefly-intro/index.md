---
title: "FireFly in the Kaleido platform"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro
scraped_at: 2026-07-23T15:55:36.296Z
---

# FireFly in the Kaleido platform

Firefly serves as the interface for your application to interact with the underlying blockchain and serving two important functions; exposing a configurable RESTful API Interface that works with any smart contracts to ensure exactly transaction delivery, and reliably listening and indexing smart contract events.

In first generation Web3 Applications, many enterprises and early solutions utilized libraries such as ethers, or web3 to handle transaction submission and signing. While this works for transactions that take the "Happy Path" (i.e. those that work correctly, the first time, every time) the complexity becomes apparently when developers begin to account for error cases in a transaction's lifecycle. Through extensive experience helping build these first generation solutions, Kaleido recognized the need for a standard, open source, community supported middleware layer, leading us to develop and open source the code base that became Firefly.

It deals with the two most important layers of transport which is getting data in and out with proper idempotency, sequencing, and retries. Additionally, FireFly comes with a variety of modules including pluggability of OAuth systems, keys, and databases along with an Open API generator and event delivery mechanisms. To learn more, visit the [FireFly docs](https://hyperledger.github.io/firefly/latest/).

FireFly on the Kaleido platform contains enterprise-grade enhancements over the open-source version. These enhancements are manifested throughout the [various services](../../../../kaleido-platform/key-concepts/services/index.md) and include out of the box support for [OpenID](../../../../kaleido-platform/access-management/sso/index.md), [key management providers](../../../key-management/introduction/index.md), and much more.

FireFly underpins the Kaleido platform and is an open-source codebase donated by Kaleido to LF Decentralized Trust, the leading community for open source Web3 and blockchain solutions.

![FireFly](../../../../../../assets/docs.kaleido.io/platform/assets/images/firefly_architecture-f4fd0ed7d10f19d001b9fc42fdbdf38a.png)
