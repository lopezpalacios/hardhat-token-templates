---
title: "Create and deploy the ERC-20 contract"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/create-and-deploy-contract
scraped_at: 2026-07-23T15:54:27.373Z
---

# Create and deploy the ERC-20 contract

Your connector already has one or more **chain standard APIs** created during the platform setup. Chain standard APIs provide generic methods specific to the connected chain. For EVM chains this includes smart contract deployment and interaction, native token transfers, and transaction querying.

For this guide we will create a **custom API** to interact with the ERC-20 smart contract specifically.

Within the configured Web3 Middleware stack, navigate to **APIs** and click **Create API**, then select the **Custom API** option. Select the ERC-20 build from the smart contract manager and give the API a name such as `erc20-api`. When prompted to select connector flows, select all. Connector flows are the pre-built transaction pipelines (such as submit and query) the API will use to interact with the chain. Also enable **Create a custom stream factory for this API** and give the factory a name such as `erc20-stream-factory`. Click **Create**.

The stream factory will be used in the final step of this guide to wire up event streaming from the contract.

> For more details on the types of APIs supported within a connector, review the [APIs documentation](../../../web3-middleware/firefly-v2-connectors/evm/apis/index.md).

## Deploy the smart contract[​](./index.md#deploy-the-smart-contract "Direct link to Deploy the smart contract")

You should now be within the custom API, where you can see a variety of operations supported for the smart contract. Select the **Deploy** operation and click the hyperlink to open the Swagger view. Use the **/deploy/constructor** operation to deploy the smart contract. You will need to provide the **input.key**, the Ethereum address of the signing key you want to use, which you can find by navigating to **Key management**, opening your keystore, and copying the address displayed next to your key. All other fields are optional.

After selecting the **/deploy/constructor** endpoint, click **Try it out** and enter the following payload, replacing the placeholder values. You can provide an idempotency key to ensure the deploy transaction is submitted exactly once:

```
{  "idempotencyKey": "deploy1",  "input": {    "input": {      "initialOwner": "<replace with signing key address>"    },    "key": "<replace with signing key address>"  }}
```

A successful submission returns a `202` response confirming the transaction has been accepted:

```
{  "output": null,  "id": "ftx:6bpqsuh2tz",  "position": 1,  "idempotencyKey": "deploy1"}
```

Once submitted, navigate to the **Transactions** tab within the Web3 Middleware stack. Click on the deploy transaction to view its details. In the `Details` section right beneath `Status` you will find the `contractAddress` of the deployed contract, for example:

```
"contractAddress": "0x2096e419bf404f2ee28aa304859473ee7cea5930"
```

Copy this contract address as it will be needed to invoke operations on the contract in the next step.

From the **Output**, also copy the Block Number. This will be formatted as a hexadecimal, for example:

```
{"receipt": {"blockNumber": "0x19ac"}}
```

We will use this in the final step of this quick start as the beginning of our event stream so that we only index the relevant blocks for this new contract.
