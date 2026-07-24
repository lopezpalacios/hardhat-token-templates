---
title: "Azure Key Vault integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/azurekeyvault
scraped_at: 2026-07-23T16:10:53.326Z
---

# Azure Key Vault integration

This guide will walk you through integrating Azure Key Vault to the Kaleido platform. Note you must have an existing Azure account to follow along in the guide.

## Azure Key Vault[​](./index.md#azure-key-vault "Direct link to Azure Key Vault")

Azure Key Vault provides hardware security modules (HSM) that are maintained in the Azure Cloud. This allows clients total control of their cryptographic materials in hardware and firmware without being exposed to any operators, including Microsoft. Using a HSM based keys management provides the highest level of security.

The Kaleido platform supports using keys maintained by Azure Key Vault to sign transactions. The Kaleido platform communicates with Azure Key Vault via HTTP over TLS to discover the list of signing accounts and sends it payloads to sign. During the entire process the signing keys remain inside the customer's Azure Key Vault instance and are never shared with Kaleido.

## Create & Configure Key Vault in Azure[​](./index.md#create--configure-key-vault-in-azure "Direct link to Create & Configure Key Vault in Azure")

Azure Key Vault is backed by FIPS 140-2 Level 2 certified HSMs keeping your keys secure. The first step is to provision a Key Vault in Azure and generate EC/P256K keys suitable for signing Ethereum transactions.

This section provides information about steps to carry out to create a Key Vault and keys.

### Register App[​](./index.md#register-app "Direct link to Register App")

Azure Key Vault authenticates requests using [Azure Active Directory access tokens](https://docs.microsoft.com/en-us/azure/active-directory/develop/access-tokens) in the header as a bearer token. Clients can obtain access tokens by registering an OAuth 2 App with Azure.

Register an app with the Microsoft Identity Platform for authentication and authorization of requests. Search for and bring up **App Registrations** in Azure Portal. Register an app by providing a user facing display `name` (specifying a name that includes the name of the key vault name is one way to make the association explicit), and the supported `account` types that can access the application. This app will be allowed access to the Key Vault in a subsequent step, with specific authorization settings. If you are using an existing Key Vault in Azure, we highly recommend you register a new app as specified in this step (vs. reusing credentials from an existing app registration for your Key Vault) that the Kaleido CloudHSM service can use for authenticated access to your organization's Azure Key Vault. Note down the `client ID` and `tenant ID` for the registered app. For further information on how to register an app with the Microsoft Identity Platform, please refer to [Azure Documentation](https://docs.microsoft.com/en-gb/azure/active-directory/develop/quickstart-register-app)

### Generate Client Secret to Access the App[​](./index.md#generate-client-secret-to-access-the-app "Direct link to Generate Client Secret to Access the App")

After the Key Vault app is successfully registered, you can create a secret for the app that can be used by external clients to authenticate with Microsoft identity platform for access to the Key Vault. Select the **Certificates & Secrets** in the menu and click on **Client secrets -> New client secret**. Provide a description and duration of validity for the secret and click **Add**. The value for the `secret` is displayed. It is important that you note down the secret value at this point, because it cannot be retrieved later.

### Create Key Vault[​](./index.md#create-key-vault "Direct link to Create Key Vault")

Create a **Key Vault** in Azure by providing `Subscription`, `Resource Group`, `Key Vault Name` and `Region`. Note down the value for the `Key Vault Name`.

Click **Next: Access policy** and click **Create** under **Access policies**. Use the following settings to configure the right level of authorization for keys in the Key Vault:

- From **Key Permissions**, check the following options:
- **Key Management Operations**: `Get`, `List`
- **Cryptographic Operations**: `Verify`, `Sign`
The above options ensures that Kaleido CloudHSM service has **read only** access to the key(s) in the key vault and is only allowed to execute `sign/verify` cryptographic operations using the key(s).
- From **Select Principal**, select the `app` that was created in the previous step. This ensures that the secret value generated in the app can be used to create an authenticated session to the Key Vault.

Complete creation by clicking the **Review & Create** button. For further information on how to create a Key Vault, please refer to [Azure Documentation](https://docs.microsoft.com/en-us/azure/key-vault/secrets/quick-create-portal).

### Create SECP256K1 Key for Ethereum Transaction Signing[​](./index.md#create-secp256k1-key-for-ethereum-transaction-signing "Direct link to Create SECP256K1 Key for Ethereum Transaction Signing")

In Azure Portal, go to **Key Vault** and bring up the key vault that was created in the previous step. Click the **Keys** selection in the left hand menu and click on **Generate/Import**. Use the following options for creating the key:

| Field | Value |
| --- | --- |
| Options | `Generate` |
| Name | `name` for the key |
| Key Type | `EC` (elliptic curve) |
| Elliptic Curve Name | `P-256K` |
| Enabled | `Yes` |

Repeat this step for any additional keys you'd like to create.

## Creating your Azure Key Vault keystore[​](./index.md#creating-your-azure-key-vault-keystore "Direct link to Creating your Azure Key Vault keystore")

To create an Azure Key Vault keystore, navigate to the "Key management" section on the left navigation bar.

Navigate to the "Keystores" section and click "Add keystore".

Select the "Azure Key Vault" keystore type, click "Next" and provide a keystore name. Fill in key vault name, tenant ID, client ID and client secret fields with the values you noted down while creating and configuring the key vault and app in Azure. Add the Azure Key Vault keystore by clicking "Add".

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Once an Azure Key Vault keystore has been created, keys can only be created in that keystore by the discovery of existing keys from the associated keystore provider. Creation of new keys is not supported.

The `name` for a key created through discovery is set to the name of the key in the Azure Key Vault.

The `keyHandle` for a key created through discovery is set to the name of the key in the Azure Key Vault.
