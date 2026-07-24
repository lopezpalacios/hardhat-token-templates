---
title: "Managed Wallet Usage"
source: https://docs.kaleido.io/baas/kaleido-services/wallet/usage
scraped_at: 2026-07-24T12:50:01.461Z
---

# Managed Wallet Usage

## Deploying a Wallet[​](./index.md#deploying-a-wallet "Direct link to Deploying a Wallet")

The managed wallet allows the generation and management of individual ethereum accounts that can be used for signing transactions by other linked Kaleido services. These include generating and transferring tokens, as well as submitting transactions via the REST API Gateway.

- From within an existing environment dashboard, expand the **Key Management** section and click **Managed Wallets** from the left-hand navigation menu.

![Key Management Dashboard](../../../../../assets/docs.kaleido.io/baas/assets/images/key_management_dashboard-96ada8832564176a624a9e3a0218acc8.png)

- Here, select **Create New** to create a new wallet runtime for your Ethereum accounts.

![Managed Wallet Dashboard](../../../../../assets/docs.kaleido.io/baas/assets/images/managed_wallet_dashboard-b7a8697f906e4aee440abbe25ef02b95.png)

- Select the wallet's membership, and provide a name for the runtime (e.g. `Test Wallet`). Click **Next** to proceed and select wallet type.

![Managed Wallet Create](../../../../../assets/docs.kaleido.io/baas/assets/images/create_managed_wallet-bf06f32bf1b2da1f9793cf87bed344ff.png)

- Kaleido provides functionality for two managed wallet types: a standard Kaleido Wallet and [HD Wallets](../../hdwallet/introduction/index.md). We'll be creating a Kaleido Wallet, which allows for the generation and management of individual Ethereum accounts, that can be used for signing transactions by other linked Kaleido services. Select **Kaleido Wallet** and click **Next**.

![Kaleido Wallet Select](../../../../../assets/docs.kaleido.io/baas/assets/images/managed_wallet_type-ba2c3b9409e72f406f7a21729aa7ac5c.png)

- Once finished provisioning, you'll now have a new managed wallet containing one or more accounts that can be used to generate and transfer tokens, or to submit transactions via the [REST API Gateway](../../ethconnect/introduction/index.md). The wallet automatically creates the first account for you, but feel free to click **New Account** to create additional accounts which will be visible in the Accounts table on your wallet dashboard.

![Create New Managed Wallet Account](../../../../../assets/docs.kaleido.io/baas/assets/images/managed_wallet_create_account-88be8d9165682ca72299b903b35fdcd8.png)

- Now that you have a new account you can click directly on it to copy the address string or navigate to additional account details (e.g. balances and transactions).

![Managed Wallet Address](../../../../../assets/docs.kaleido.io/baas/assets/images/managed_wallet_address-5ce3ef08c2e7378b0b406fb77394aca3.png)

## Submit transactions via the REST API Gateway[​](./index.md#submit-transactions-via-the-rest-api-gateway "Direct link to Submit transactions via the REST API Gateway")

The best way to make use of your newly created wallet is to submit a simple transaction using one of the available addresses, and this can be done seamlessly with the functionality of the REST API Gateway. Identify one of the available wallet addresses that you'd like to leverage and refer to the [REST API Gateway](../../ethconnect/usage/index.md) usage instructions to deploy a new smart contract.

- Within your Gateway API, select **Deploy Instance** to view the instance through the interactive Swagger interface.

![Gateway API Deploy](../../../../../assets/docs.kaleido.io/baas/assets/images/gateway_api_deploy-d329c476ee5ed4663fc136e1115a1b00.png)

- From here, we can select one of the wallet accounts that we previously created by clicking the highlighted area and choosing an account.

![Gateway API Wallet](../../../../../assets/docs.kaleido.io/baas/assets/images/gateway_api_wallet-42fe0368ecc68b23e443b15c04e5bb50.png)

- Select one of your Eth Wallet accounts from this screen.

![Gateway API Selection](../../../../../assets/docs.kaleido.io/baas/assets/images/gateway_api_wallet_menu-b605f5d26c0252715838c22acbcd85a2.png)

- Finally, hit **View API** to see the generated Swagger UI! You'll notice that fields in the `POST` method such as `kld-from` are already pre-generated with your signing address from the wallet. From here, feel free to create new transactions using the interactive interface.
