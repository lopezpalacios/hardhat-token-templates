---
title: "Mint and invoke the connector"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/invoke-connector
scraped_at: 2026-07-23T15:54:29.642Z
---

# Mint and invoke the connector

From the Web3 Middleware stack, navigate back to your Custom API. You can do this by clicking **APIs** and selecting the ERC20 Custom API created in the last step.

## Mint tokens[​](./index.md#mint-tokens "Direct link to Mint tokens")

Before querying balances, mint an initial supply of tokens to your signing key's address. Select the **Send transactions** operation and click **/send/mint**. We will use the contract address obtained in the previous step to call operations on the deployed contract. Click **Try it out** and enter the following payload, replacing the placeholder values:

```
{  "input": {    "input": {      "amount": "1000000000000000000000",      "to": "<replace with recipient address>"    },    "key": "<replace with contract owner address>",    "to": "<replace with contract address>"  }}
```

- **amount** — the number of tokens to mint in 18-decimal format. `1000000000000000000000` represents 1000 tokens.
- **to** (inside `input.input`) — the `0x` address that will receive the minted tokens. Use the signing key address you copied from the key manager.
- **key** — the `0x` address or key URI of the contract owner. This must be the same key you specified as `initialOwner` when deploying.
- **to** (inside `input`) — the contract address obtained from the deploy step.

Click **Execute**. A successful submission returns a `202` response:

```
{  "output": null,  "id": "ftx:6bpqsuh2tz",  "position": 2}
```

Navigate to the **Transactions** tab within the Web3 Middleware stack and confirm the `submit.mint` transaction shows a status of **Succeeded**.

## Query the balance[​](./index.md#query-the-balance "Direct link to Query the balance")

With tokens minted, scroll up in the swagger to the **POST /view/balanceOf** operation to verify the balance of the recipient address. Enter the following payload:

```
{  "input": {    "input": {      "account": "<replace with recipient address>"    },    "to": "<replace with contract address>"  }}
```

The `to` field is the contract address and the `account` field is the address you minted tokens to. A successful call returns a `200` status code with the balance:

```
{  "output": {    "methodSignature": "balanceOf(address)",    "output": {      "0": "1000000000000000000000"    }  },  "transaction": {    "status": "success",    "operation": "call.balanceOf"  }}
```

The value `1000000000000000000000` confirms the 1000 tokens minted in the previous step are held at that address.

You have now deployed an ERC-20 smart contract, minted tokens, and verified a balance through a FireFly v2 connector. The next step is to [set up event streams and indexing](../index-and-model-assets/index.md) so that contract activity is captured in the Digital Assets layer.
