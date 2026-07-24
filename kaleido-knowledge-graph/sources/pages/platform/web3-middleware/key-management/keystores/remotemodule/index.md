---
title: "Remote module integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/remotemodule
scraped_at: 2026-07-23T16:10:56.121Z
---

# Remote module integration

This guide will walk you through how to setup a remote module keystore in order to perform remote signing with the Kaleido platform.

## Remote signing in Kaleido platform[​](./index.md#remote-signing-in-kaleido-platform "Direct link to Remote signing in Kaleido platform")

When needing to work with signing keys that reside in an external or remote system, it may not be possible to integrate with that system using one of the platform's technology specific keystore types (such as Fireblocks or AWS). Even when signing keys do reside in such a system, your enterprise may not be able to provide the platform direct access to that key store.

One approach to integrating with such signing keys is through the use of a remote module keystore. A remote module keystore is one that allows you to work with your enterprise's key store through the use of an intermediary known as a [remote signing module](./index.md#implementing-the-remote-signing-module).

A remote signing module is typically an application hosted externally to the Kaleido platform that implements an interface to a specification for signing. This allows the remote keystore in the platform to connect to and communicate with the remote signing module. The role of the remote signing module is to integrate with a signing solution (such as a remote key store) that is utilitised whilst servicing requests from the remote module keystore.

[![Remote signing architecture](../../../../../../assets/docs.kaleido.io/platform/assets/images/remotesigningarchitecture-0d5350284903d2532db21db9a2aa1a03.png)](https://docs.kaleido.io/platform/assets/files/remotesigningarchitecture-0d5350284903d2532db21db9a2aa1a03.png/)

Once setup, the remote module will operate like any other keystore type in the platform.

## Implementing the remote signing module[​](./index.md#implementing-the-remote-signing-module "Direct link to Implementing the remote signing module")

It is preferable to have the remote signing module implemented and ready for use before the creation of any remote module keystore. This is so that the keystore can start to communicate with the signing module as soon as it is created.

The implementation and hosting of a remote signing module is completely under your control. You can use any architecture, programming language, access control rules as meets the requirements of your enterprise.

What is required of any remote signing module is that it implements the following interface:

- `resolve` - for resolving a request to create a new or identify an existing signing key in the remote key store, as part of a wider key creation request in the Kaleido platform.
- `sign` - for the signing of payloads by a signing key in the remote key store, as part of a wider sign transaction or sign payload request in the Kaleido platform.

For more information on implementing a remote signing module, please speak to your Kaleido representative who can provide further details on remote signing in the platform.

## Creating your remote module keystore[​](./index.md#creating-your-remote-module-keystore "Direct link to Creating your remote module keystore")

When you create a new remote module keystore, the following configuration can be set:

- **Name** - a unique name for the keystore in the scope of the key manager service.
- **Mode** - the keystore must be configured with an operational mode, one of either:
- **JSON-RPC over REST** - you provide the remote signing module endpoint **URL** that the keystore will send requests to. Optionally you can provide an **Authentication token** value that will be set on any request authorization header.
- **For JSON-RPC over Websockets** - no additional configuration is required as your remote signing module will need to initiate the connection to the keystore.

For JSON-RPC over REST you can optionally provide a set of TLS certificates to enable TLS client-server mutual authentication between the platform and your remote signing module.

### Mode[​](./index.md#mode "Direct link to Mode")

The remote signing capability of the keystore can operate in one of two different protocol **modes**.

#### JSON-RPC over REST[​](./index.md#json-rpc-over-rest "Direct link to JSON-RPC over REST")

Conventional RESTful HTTP JSON-RPC connections requests will be sent to the remote signing module directly by the platform, and an appropriate response will need to be sent back after handling that request.

#### JSON-RPC over Websockets[​](./index.md#json-rpc-over-websockets "Direct link to JSON-RPC over Websockets")

For implementations of the signing module where network ingress is restricted, but egress is more available, it is possible for the signing module to initiate a connection to the platform, and then wait for notifications containing requests to list, resolve and sign.

For this mode of operation, the remote signing module is required to initiate the communication between itself and the Kaleido platform. This is done through:

- Connecting to the websocket endpoint for the remote module keystore in the Kaleido platform.

> Note: Any connection request will need to provide an appropriate authorization header to authenticate with the platform.

- Sending a message to the connected websocket server to register as a subscribed remote signing module for that keystore.

After subscribing the keystore will then delegate any list, resolve, and sign requests to any subscribed remote signing module.

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

This keystore can operate in either direct mapping or key derivation mode. It is the implementation of the remote signing module that the remote module keystore provider communicates with that determines the underlying behaviour.
