---
title: "Deploy the ERC-20 smart contract"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/firefly-v1-getting-started/deploy-erc20-contract
scraped_at: 2026-07-23T16:09:34.606Z
---

# Deploy the ERC-20 smart contract

We will be creating and deploying a simple solidity smart contract that uses the [ERC-20 token standard](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/). We will use the contract manager to first create the contract, build, and deploy it to the blockchain network.

### Build the contract

Select **Builds** under **Smart contracts** from any stack navigation menu and click **Create build**. For the build, keep the default smart contract **source** set to "Generate a new smart contract". Update the settings for the smart contract as follows:

- Contract type: **Fungible: ERC-20**
- Name: **GuideERC20**
- Symbol: **ERC20TKN**
- Premint: **10**
- Features: select **Mintable** and **Burnable**

Click **Next** and then provide the configuration for the build itself as follows:

- Name: **GuideERC20_build**
- Path: Set path to **contracts** and click **Add**
- Compile settings: Keep the selected default values

Click **Create** to create the build.

### Deploy the contract

Select the created build under the **contracts** path, and click **Deploy**. Provide the following values for deploying the build:

- FireFly service - select the **FireFly service**
- Keystore - select an existing keystore if not already selected or create a new one.
- Keystore key - Select the **key** that will be used sign the transaction. Click **Select** to then choose an existing key or create a new one.
- Action name - give the deploy action a name, for example **GuideERC20_deploy**

Click **Deploy** to deploy the build with the above settings.

You should see that for the build there is a new **Deploy** action that should have **Succeeded**. This means that the contract was succesfully deployed to the blockchain network. We can verify this by viewing the transaction in the Web3 Middleware that contains the FireFly service that was used to deploy the contract. Navigate to the Web3 Middleware and select **Activity -> Transactions** in the navigation menu. Observe an entry of type **Contract deploy** for the smart contract deployment.

You can also use the block indexer (if you have one in your blockchain network's Chain Infrastrcture) to observe the contract being deployed to the blockchain.
