---
title: "Getting started with connectors"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/getting-started-with-connectors
scraped_at: 2026-07-23T15:55:24.068Z
---

# Getting started with connectors

Follow these steps to create a connector stack, configure an initial set of connector resources, and invoke the connector to transact with the chain.

> To follow along with the optional steps in this guide you will need to have created at least one signing key in the key manager and at least one build in the smart contract manager. You can follow the instructions in the [optional prerequisites section](./index.md#optional-prerequisites) if you need to setup a key and smart contract.

### 1. Create a connector stack[​](./index.md#1-create-a-connector-stack "Direct link to 1. Create a connector stack")

Select **Create Web3 Middleware** to start the guided experience for creating a new Web3 Middleware stack, and choose the **FireFly v2 connectors** product.

Now select the **ecosystem** this connector will work with. To connect to existing **Chain Infrastructure** select your stack from the top of the page. To connect to **Chain Infrastructure** in another environment, follow the **external node** options.

To connect to an external node, select the ecosystem, and follow steps on the next page to connect to the chain. Review the summary of the new stack, and click **Create**.

### 2. Configure connector resources[​](./index.md#2-configure-connector-resources "Direct link to 2. Configure connector resources")

Once the stack has been created, click **Configure connector**. The wizard will guide you to create a set of connector resources which are the building blocks of your connector.

First review the **configuration profiles** which will be created for this connector to control how transactions are orchestrated. Optionally edit the default values for bespoke use cases.

Next review the complete collection of resources which will be created. Learn more about how these resources work together in the **Connectors overview**.

Click **Create** to create this collection of resources. The connector is now ready to use.

### 3. Create a custom API[​](./index.md#3-create-a-custom-api "Direct link to 3. Create a custom API")

> For more details on the types of APIs supported within the connector, review the [APIs section](../evm/apis/index.md).

The connector will already have one or more **chain standard APIs** which were created in the configure connector step. **Chain standard APIs** provide generic methods specific to the chain being connected to. In the case of standard EVM chains, this includes smart contract deployment and interaction, native token transfers and transaction querying endpoints.

For this getting started guide, we will create a Custom API to interact with a custom smart contract.

Navigate to **APIs** and click **create API** and select the **custom API** option. Select an existing build or manually provide the smart contract details. Select all of the connector flows, choose a name for the API, and click **create**.

The API is ready to use.

### 4. Deploy a smart contract[​](./index.md#4-deploy-a-smart-contract "Direct link to 4. Deploy a smart contract")

Navigate to **APIs**, click into the custom API you have just created. Click the **OpenAPI UI** button to open the swagger view. Use the **/submit/deploy** operation to deploy the smart contract by providing the **input.key**. All other properties are optional.

The input.key should be provided as an ethereum address. You can provide an idempotency key to ensure that the deploy transaction is submitted once only. An example payload is shown below:

```
{  "idempotencyKey": "deploy1",  "input": {        "key": "0x50905558dc321223a91fe9af165629e416fc53f3"     } }
```

When you submit the transaction you should get a status code 202 response with the following response body.

```
{  "id": "ftx:6bpqsuh2tz",  "position": 1,  "idempotencyKey": "deploy1"}
```

This indicates that the request was submitted successfully to the chain.

Once the deploy transaction is submitted, navigate to the **transactions** tab within the Web3 Middleware stack, you should have a successful transaction associated with your deploy. Click on this to see the transaction details. In the extraInfo section of the currentState you will find a contractAddress field which shows the on-chain address of the deployed contract.

Copy this contract address so that it can be used to call subsequent operations.

```
"contractAddress": "0x2096e419bf404f2ee28aa304859473ee7cea5930",
```

### 5. Invoke the connector[​](./index.md#5-invoke-the-connector "Direct link to 5. Invoke the connector")

Return to the OpenAI UI of the custom API. Use the contract address that you obtained earlier to call operations on the contract. This example shows a payload for calling the `balanceOf` method of a standard ERC20 smart contract:

```
{  "input": {    "input": {      "account": "0x50905558dc321223a91fe9af165629e416fc53f3"    },    "to": "0x2096e419bf404f2ee28aa304859473ee7cea5930"  },  "returnDebugInfo": true,  "returnTransactionState": true}
```

Note that the `to` field is set to the contract address and the `account` field is set to the ethereum address of the account to fetch the balance for. In this instance we have reused the same ethereum address as the signing key.

When you submit the transaction you should see successful `200` status code. The response data will show the return value from the smart contract `balanceOf` method. For example:

```
{  "output": {    "methodSignature": "balanceOf(address)",    "output": {      "0": "400000000000000000000000"    }  },  "transaction": {    "id": "ftx:br5viqruk4",    "idempotencyKey": null,    "position": 0,    "created": null,    "updated": null,    "workflowId": "flw:9l51ok6mvn",    "operation": "call.balanceOf",    "status": "success",    "currentSequence": null,    "identity": "kld:///user/u:qvaalc1ieo",    "sequences": [      "0x2096e419bf404f2ee28aa304859473ee7cea5930"    ],    "labels": null,    "stage": "succeeded",    "state": {      "input": {        "input": {          "account": "0x50905558dc321223a91fe9af165629e416fc53f3"        },        "to": "0x2096e419bf404f2ee28aa304859473ee7cea5930"      },      "method": {        "abi": [          {            "inputs": [              {                "internalType": "address",                "name": "account",                "type": "address"              }            ],            "name": "balanceOf",            "outputs": [              {                "internalType": "uint256",                "name": "",                "type": "uint256"              }            ],            "stateMutability": "view",            "type": "function"          },          {            "inputs": [],            "name": "InvalidShortString",            "outputs": null,            "type": "error"          },          {            "inputs": [              {                "internalType": "string",                "name": "str",                "type": "string"              }            ],            "name": "StringTooLong",            "outputs": null,            "type": "error"          }        ],        "method": "balanceOf"      },      "query": {        "methodSignature": "balanceOf(address)",        "output": {          "0": "400000000000000000000000"        }      }    }  },  "debug": {    "stateUpdates": [      {        "id": "fsu:hjjygtpe2z",        "created": null,        "updated": null,        "transactionId": "ftx:br5viqruk4",        "workflowId": "flw:2d5i8r4faa",        "operation": "query",        "sequence": "0x2096e419bf404f2ee28aa304859473ee7cea5930",        "stackDepth": 2,        "flowNode": "stage.call",        "nextStage": "succeeded",        "stateUpdates": [          {            "op": "add",            "path": "/output",            "value": {              "methodSignature": "balanceOf(address)",              "output": {                "0": "400000000000000000000000"              }            }          }        ]      },      {        "id": "fsu:lp43rwmju1",        "created": null,        "updated": null,        "transactionId": "ftx:br5viqruk4",        "workflowId": "flw:9l51ok6mvn",        "operation": "call.balanceOf",        "stackDepth": 1,        "flowNode": "subflow.query",        "nextStage": "succeeded",        "stateUpdates": [          {            "op": "add",            "path": "/query",            "value": {              "methodSignature": "balanceOf(address)",              "output": {                "0": "400000000000000000000000"              }            }          }        ]      }    ]  }}
```

## Optional prerequisites[​](./index.md#optional-prerequisites "Direct link to Optional prerequisites")

### 1. Creating a key in the key manager[​](./index.md#1-creating-a-key-in-the-key-manager "Direct link to 1. Creating a key in the key manager")

- Starting from the environment dashboard click on the **Key management* panel.
- If you have not already create a key manager then click on the **Create key manager** button.
- Accept the default configuration by clicking **Create**.
- Once the key manager has become ready click the **Add keystore** button.
- Select **Kaleido HD wallet** from the keystore type options
- Give the keystore a name and make a note of the recovery passphrase, you will need this if you ever need to regenerate your HD wallet.
- Select the protocols that you want your HD wallet to support. For this example we are assuming that you are using a **Chain Infrastructure** stack running **Besu** so select **Ethereum**.
- When you have created the wallet click the **Add key** button to add a key to the wallet.
- Give the key a name and then press the **Create** button.

### 2. Creating a smart contract definition in the smart contract manager[​](./index.md#2-creating-a-smart-contract-definition-in-the-smart-contract-manager "Direct link to 2. Creating a smart contract definition in the smart contract manager")

- Starting at the environment dashboard click the **Smart contract management** panel.
- If you have not yet created a contract manager in this environment click the **Create contract manager** button
- Click the **Create** button to accept the default configuration.
- Once the smart contract manager becomes ready select **Builds** from the tabs on the left.
- Press the **Create build** button
- In the **Contract type** drop down select **Fungible: ERC-20**
- In the **Premint** section enter the value 1000
- Under **Features** select **Mintable** and **Burnable**
- Leave all other values set to their default settings and press the **Next** button.
- Optionally give your smart contract build a name and in the **Path** section add a path to group your contracts and then click the **Create** button
- Your smart contract build is now stored in smart contract manager. Do not deploy it yet, instead it will be deployed by the EVM connector in [step 4 above.](./index.md#4-deploy-a-smart-contract)
