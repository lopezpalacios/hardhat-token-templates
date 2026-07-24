---
title: "Metamask"
source: https://docs.kaleido.io/baas/developers/smart-contracts/metamask
scraped_at: 2026-07-24T12:49:05.418Z
---

# Metamask

MetaMask is a secure browser wallet, providing a user interface to manage your identities on different sites and sign blockchain transactions. With MetaMask you can run DApps directly in your browser and communicate securely with your own Kaleido nodes. If you don’t have MetaMask installed in your browser, you can download the extension [here](https://metamask.io/).

The following blog – [Kaleido Meets Metamask](https://www.kaleido.io/blockchain-blog/kaleido-meets-metamask) – provides a useful walkthrough for connecting to a Kaleido chain via the wallet interface and funding a MetaMask account with Ether from your permissioned Kaleido environment.

The [Drizzle Kaleido Truffle](../truffle/index.md#using-the-drizzle-front-end) box demonstrates MetaMask as the signing utility for a React-based browser application targeting the Simple Storage smart contract.

## Creating a Custom RPC connection[​](./index.md#creating-a-custom-rpc-connection "Direct link to Creating a Custom RPC connection")

MetaMask can communicate with any of the public Ethereum networks and also supports customizable endpoints for private permission-based networks. To create a custom Kaleido endpoint:

- Build out the fully qualified RPC endpoint for the node you would like to target
- The string needs the application credentials injected inline with the following syntax – `https://username:password@RPCendpoint`
- You can build the string manually or use the Kaleido Connect panel to autogenerate a targetable endpoint. On the details panel for your Kaleido node, simply click the **CONNECT APP** option to generate application credentials and expose the fully qualified JSON/RPC URL.
- Open your MetaMask plugin and login to your wallet. You can use your password for standard login or rebuild the accounts deterministically using the original 12 word seed phrase
- Expand the networks dropdown at the top of the wallet interface and select **Add Network**

![Metamask Custom RPC](../../../../../assets/docs.kaleido.io/baas/assets/images/metamask_customrpc-3f37454f66892e1f40e89ad3af8aa140.png)

- In the **Network Name** field supply a name for your network to allow for easy identification. For example, “My Kaleido Chain”
- In the **New RPC URL** field supply your fully qualified node endpoint with the application credentials injected inline.
- Add the **ChainID** for your Kaleido environment. This can be retrieved by clicking on the **Settings** tab within your Kaleido environment.
- Optionally add the token **Symbol** at this step, or use the **Import Token** option after the fact to see the balance(s) for any token smart contracts on Kaleido. You will need to supply the token smart contract address when using the **Import Token** function.
- Click **SAVE** to generate the network connection profile.

![Metamask Save Complete Config](../../../../../assets/docs.kaleido.io/baas/assets/images/metamask_saveconfig-800561a3fed4391b7d19167ba3e3f5f3.png)

- If the connection is successful, your Kaleido chain will appear as a targetable endpoint in the Networks table

![Metamask Config OK](../../../../../assets/docs.kaleido.io/baas/assets/images/metamask_configok-a30645d665702cdd902659927986a78e.png)

- You can proceed to create multiple network connections for different environments and nodes
