---
title: "Tokens pools in FireFly"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/tokens/createtoken
scraped_at: 2026-07-23T16:10:44.128Z
---

# Tokens pools in FireFly

Tokens supported on the Kaleido platform include ERC-20, ERC-721, and ERC-1155. To create a token, navigate to the Smart Contract Management tab. Create a Build and select the option "generate a new smart contract."

![Supported Tokens](../../../../../../../assets/docs.kaleido.io/platform/assets/images/supportedtokens-7c0b5c544130b434c4a7084696e36080.png)

Here you can select the type of token you want along with the features needed. Additionally, you can set the token name, symbol, and other options depending on the contract selected. Code for the smart contract automatically updates on the right pane as you change the options. The token templates are derived from [OpenZeppelin open source templates](https://github.com/OpenZeppelin/openzeppelin-contracts/tree/master/contracts/token).

Alternatively, you may also import your own smart contract code as a .sol file or directly from Github. This is preferred in scenarios where you want to modify the smart contract code with custom methods or parameters.

In order to use token pools inside the Kaleido platform, token indexers for the specific ERC standards must be selected when creating a transaction manager and FireFly service.

Token indexers associated with a transaction manager can be created by selecting the corresponding ERC standards when creating a transaction manager:

![Tx manager Tokens](../../../../../../../assets/docs.kaleido.io/platform/assets/images/tokentxmgr-ea4a9c707bf48cd807cc7acd16c6d832.png)

When creating a FireFly service, the token indexers associated with the currently selected transaction manager can be chosen as the token indexers for the FireFly service:

![FF Namespace Tokens](../../../../../../../assets/docs.kaleido.io/platform/assets/images/tokenffns-8c067554205c958a78cd25b05c30a525.png)
