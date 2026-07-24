---
title: "Smart contract APIs"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/contract-apis
scraped_at: 2026-07-23T16:10:41.390Z
---

# Smart contract APIs

As noted previously, one of the core value propositions of Firefly is its ability expose an easily understandable REST API interface that developers can utilize to develop applications against in the development language of their choice. This API surface can be scoped to a specific contract address or left agnostic to any contract that conforms to a standard interface

When developers choose to develop against Firefly generated REST APIs, they also leverage properties of Firefly's transaction submission engine, including exactly once transaction delivery, idempotent transaction tracking, retries, nonce assignment, high volume transaction queuing, gas estimation, and more.

More information about how Firefly works with custom smart contracts can found in the open source Firefly [documentation](https://hyperledger.github.io/firefly/latest/tutorials/custom_contracts/)

### Creating an API Endpoint[​](./index.md#creating-an-api-endpoint "Direct link to Creating an API Endpoint")

To generate a smart contract API in your Firefly service on the Kaleido platform, leverage the Smart Contract Manager's constructs of `Builds` and `Actions`: *Note: The following actions may be done through the [Smart Contract Manager](../../../smart-contract-management/smartcontractmanagement-overview/index.md) Service's UI or API*

- Create a Smart Contract `Build`
- Once that has compiled successfully, utilize `Actions` to *Create API Endpoint*, passing in the newly created `Build` ABI and contract address, giving the endpoint a name, and specifying the Firefly service where this API should be created
- NOTE: Users are not required to pass in a contract address, as it's acceptable practice to pass in the smart contract address during the API's invocation. Examples of this could be for a factory contract or a standard interface such as an ERC-20
- Navigate to your Firefly service, and search under *Blockchain* -> *APIs* to see all available smart contract APIs on your Firefly service
- Open one of the APIs to see the generated Swagger API interface or download the JSON definition. This Swagger shows you the base URL to invoke an available endpoint, as well as all of the available endpoints
- NOTE: An HTTP API defines an `/invoke` root path to submit transactions, and a `/query` root path to send query requests to read the state back out

### Submit a Transaction[​](./index.md#submit-a-transaction "Direct link to Submit a Transaction")

Once you've generated an API surface for your smart contract, you can invoke the available methods through a standard HTTP RESTful API Interface.

For EVM chains, a transaction to `/invoke/*` results in an `eth_sendTransaction` RPC request to the blockchain, while a transaction to `/query/*` results in an `eth_call` RPC request.

As an example, if you'd like to mint some ERC-20 tokens to a wallet address you'd call the `/invoke/mint` endpoint of your API surface and pass in a request body such as the following

```
{  "idempotencyKey": "string", //one time use transaction identifier, assigned automatically if this is not set by the application  "input": {    "amount": "string", //amount of tokens to mint    "to": "string" //wallet to mint tokens to  },  "key": "string", //wallet address which should be used to sign the transaction - private key must be known to the Key Manager  "options": {}}
```
