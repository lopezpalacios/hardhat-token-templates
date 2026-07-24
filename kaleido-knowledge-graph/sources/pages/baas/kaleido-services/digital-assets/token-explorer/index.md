---
title: "Token Explorer"
source: https://docs.kaleido.io/baas/kaleido-services/digital-assets/token-explorer
scraped_at: 2026-07-24T12:49:38.381Z
---

# Token Explorer

![Token Explorer](../../../../../assets/docs.kaleido.io/baas/assets/images/token_explorer-8d855943d1151255d5a8f39e591b89fc.png)

Understand the entire token landscape within your environment. Visualize smart contracts, balances, token owners, minters and transfer activities, etc… The token explorer takes advantage of the organization information available in Kaleido and decorates the account addresses with human readable information.

## Using the Token Explorer[​](./index.md#using-the-token-explorer "Direct link to Using the Token Explorer")

The Token Explorer service provides a comprehensive look into all of the ERC20 and ERC721 token contracts that have been deployed in an environment. This includes token contracts that are deployed via the Token Factory service, as well as token contracts deployed manually via Web3 or other Ethereum client libraries.

The information displayed by the Token Explorer includes information about the token itself, as well as all token transactions that have occurred – such as minting, burning, and transferring tokens. The Token Explorer is available by default on all environments and can be accessed via the Environment Dashboard under the Services section.

To navigate to the token explorer, select **Data Explorer** in the left-hand nav underneath the **Environment** section. Then click on **Token Explorer** -> **Dashboard**.

## Token Explorer Views[​](./index.md#token-explorer-views "Direct link to Token Explorer Views")

The Token Explorer provides a number of different views which filter the data in different ways.

### Tokens[​](./index.md#tokens "Direct link to Tokens")

The Tokens view lists each token that has been deployed and allows you to click into each token to view the supply and status of the token in question. It also displays transfers specific to the token which has been selected.

![Token Explorer Contracts](../../../../../assets/docs.kaleido.io/baas/assets/images/tokens_view-f1f06a62e678e9033a417a7ac6399ee5.png)

### Transfers[​](./index.md#transfers "Direct link to Transfers")

The Transfer view displays all transfers for all tokens of the selected type, inclusive of minting and burning transactions.

![Token Transfers](../../../../../assets/docs.kaleido.io/baas/assets/images/transfers_view-87daaab4835a78430881bd925b37bc83.png)
