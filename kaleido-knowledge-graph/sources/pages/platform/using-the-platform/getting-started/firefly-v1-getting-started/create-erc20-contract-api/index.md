---
title: "Create the ERC-20 contract API"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/firefly-v1-getting-started/create-erc20-contract-api
scraped_at: 2026-07-23T15:54:27.387Z
---

# Create the ERC-20 contract API

Now that we have a deployed smart contract, the next step is to create a RESTful API to be able to interact and invoke functions on that contract.

### Create the Contract API

Continuing in **Smart contracts** select **Actions** from the navigation menu, click **New action** and select **Create API endpoint**.

To create an API endpoint for the deployed contract provide the following values:

- Build - click **Select** and then choose the build for the smart contract
- Address - Keep the **Choose the address of a deploy action** option, then click **Select** for the **Deploy action** then choose the action for the smart contract deployment

Click **Next** and then provide a **API endpoint name**, for example **guide-erc20-api**, and set an **Action name**, for example **GuideERC20_api_create**, and click **Create**.

You should see that action should have **Succeeded**, there is now an API endpoint for the deployed smart contract.

### Invoke the Contract API

Using the contract API we will:

- query the current token balance for an account
- mint some new tokens to an account
- query that account to verify the updated balance

To work with the contract API navigate and click on the action that created it, this should bring the action details into view. Click the **API** link on the **Summary** section for the action which should navigate to the API under the FireFly service where it was created, and bring the API details into view. The API can then be opened in a new browser tab from the **UI** link in the API details.

The new tab will present a visual [Swagger UI](https://swagger.io/tools/swagger-ui/) REST API that can then be used to invoke functions on the deployed smart contract.

### Query the balance of the address that deployed the contract

When the contract was deployed it was pre-minted with a value of tokens that are owned by the address that deployed the contract. That address is the key that was used to deploy the contract. To query the balance of any address, we will use the `/query/balanceOf` API. To find the address of the key that deployed the smart contract navigate to the key manager service, select the keystore that the key resides within, find the key and copy the **address** (this will be an Ethereum address, for example `0xddf285b3b5e017be731d09cfbf3b7a5dfa4ebeb7`). Provide the address as the `input.account` value in the **Request body** for the API request, optionally providing an `idempotencyKey` value, for example:

```
{  "idempotencyKey": "balanceDeployer1",  "input": {    "account": "0xddf285b3b5e017be731d09cfbf3b7a5dfa4ebeb7"  }}
```

Submit the request, the response should contain an `output` value of `10000000000000000000` (or equivalent to the pre-mint value set when the build for the smart contract was created).

### Mint new tokens to an address

First we need a new key that will be the account that new tokens will be minted to. To create a new key navigate to the existing key manager service and keystore, and add a new key by selecting **Add key**, provide a name for the key, for example **receiver** and then click **Add**. Copy the **address** of the new key as this will be used in the API request to mint new tokens.

Navigate back to the contract API, and validate that currently the newly created key's address has a balance of `0` by calling the same `/query/balanceOf` API and setting the `input.account` value to the address of the new key. The response should contain an `output` value of `0`.

To mint new tokens to this address use the `/invoke/mint` API providing the address of the new key as the `input.to` value, the address of the key that deployed the contract as the `key` value, and a value for the amount. Optionally providing an `idempotencyKey` value, for example:

```
{  "idempotencyKey": "mintReceiver1",  "input": {    "amount": "1000000000000000000",    "to": "0x2f7898ef10559a127b834dd64244a37f304f0ca5"  },  "key": "0xddf285b3b5e017be731d09cfbf3b7a5dfa4ebeb7"}
```

You should receive a `202` code response along with a details about the invocation.

To verify that the mint was successful and that the submitted transaction succeeded call the `/query/balanceOf` API for the same address that was set in the `input.to` field of the mint request. The `output` value should be the same as the `input.amount` value of that mint request.

And for further verification we can go and view the submitted transaction in the Web3 Middleware that contains the FireFly service that invoked the contract. Navigate to the Web3 Middleware and select **Activity -> Transactions** in the service navigation menu. Observe an entry for type **Contract invoke** for the smart contract mint request.
