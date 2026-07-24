---
title: "UUPS upgradable smart contracts"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/upgradeable-smart-contracts/uups
scraped_at: 2026-07-23T16:09:58.000Z
---

# UUPS upgradable smart contracts

Upgrade the implementation of a smart contract using a proxy contract to track and delegate calls to the current implementation.

![UUPS upgradeable smart contracts](../../../../../../assets/docs.kaleido.io/platform/assets/images/uups-74b67cf9ebb2a747ce54c1fd318aa35c.png)

- User deploys a smart contract that implements the [Universal Upgradeable Proxy Standard (UUPS - ERC 1822)](https://eips.ethereum.org/EIPS/eip-1822)
- User deploys a [ERC1967Upgrade](https://docs.openzeppelin.com/contracts/4.x/api/proxy#ERC1967Upgrade) proxy contract that sets the deployed UUPS contract as the current implementation
- All calls to the current implementation are proxied through the proxy contract
- User deploys a different ERC-1822 smart contract as the new implementation for the upgradeable contract
- Proxy contract is updated with the new implementation
- All subsequent calls are now proxied to the new implementation

<details>
<summary>Good for</summary>

- When you have a single contract that you will likely need to upgrade
- When each proxy is independent and has its own lifecycle with its own upgrade process

</details>

<details>
<summary>Works well with</summary>

- CI/CD pipeline

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Smart contract management

</details>

<details>
<summary>Consider alternatives if</summary>

- You have many proxies that share a common upgrade process, look at using the Beacon Proxy pattern
- You have many proxies that refer to the same implemenatation, look at using the Beacon Proxy pattern

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Deploy a first implementation of a smart contract that is configured to be upgradeable.
- Deploy a proxy contract to manage the implementation of the upgradeable smart contract.
- Deploy a second implementation of the upgradeable smart contract.
- Use the proxy contract to upgrade from the first implementation to the second.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

The [Universal Upgradeable Proxy Standard (UUPS - ERC 1822)](https://eips.ethereum.org/EIPS/eip-1822) allows for the handling of upgrades for proxy-based upgradeable contracts. It works by intercepting all calls to the proxy contract and redirecting them to the current implementation contract.

## Usage[​](./index.md#usage "Direct link to Usage")

### Build and deploy the first implementation for the upgradeable contract[​](./index.md#build-and-deploy-the-first-implementation-for-the-upgradeable-contract "Direct link to Build and deploy the first implementation for the upgradeable contract")

This recipe provides two simple implementation contracts that both use the [UUPSUpgradeable](https://github.com/OpenZeppelin/openzeppelin-contracts-upgradeable/blob/2d081f24cac1a867f6f73d512f2022e1fa987854/contracts/proxy/utils/UUPSUpgradeable.sol) abstract contract. Any set of contracts that use a similar UUPS base can be used with this recipe.

The first implementation of the upgradeable contract is defined as follows:

```
// contracts/UUPSBoxV1.sol// SPDX-License-Identifier: MITpragma solidity ^0.8.0;import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";contract BoxV1 is UUPSUpgradeable {   uint256 private _value;   function initialize() initializer public {       __UUPSUpgradeable_init();   }   function _authorizeUpgrade(address newImplementation)       internal       override   {}   // Emitted when the stored value changes   event ValueChanged(uint256 value);   // Stores a new value in the contract   function store(uint256 value) public {       _value = value;       emit ValueChanged(value);   }   // Reads the last stored value   function retrieve() public view returns (uint256) {       return _value;   }}
```

Copy the solidity code above and save as a new file (for example **UUPSBoxV1.sol**).

Use **Contract manager** to create a new build for the above contract, select "**Upload a solidity file**" and upload the solidity file that you created.

Click **Next** and then provide the configuration for the build as follows:

- Name: **UUPSBoxV1_build**
- Path: Set path to **contracts/uups** and click **Add**
- Compile settings: Keep the selected default values

Click **Create** to create the build.

Once the build completes, deploy an instance of the contract. Name the deploy action something that will help you identify it such as "**deploy-uups-box-v1**".

Once the deploy action has succeeded, click into the action to get the contract address as this will be needed when deploying the proxy contract.

### Build the proxy contract[​](./index.md#build-the-proxy-contract "Direct link to Build the proxy contract")

The proxy contract will be the used to delegate calls to another contract, initially this will be the first implementation of our upgradeable contract.

Use **Contract manager** to create a new build for the proxy contract, select "**Import solidity files from GitHub**" and set the value of the URL to be [https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.6/contracts/proxy/ERC1967/ERC1967Proxy.sol](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v4.9.6/contracts/proxy/ERC1967/ERC1967Proxy.sol) (this contract implements an upgradeable proxy). You can click preview to view the solidity code for the contract.

Click **Next** and then provide the configuration for the build as follows:

- Name: **UUPS_proxy_build**
- Path: Use the existing path **contracts/uups**
- Compile settings: Keep the selected default values

### Deploy the proxy contract[​](./index.md#deploy-the-proxy-contract "Direct link to Deploy the proxy contract")

Use **Contract manager** to deploy an instance of the proxy contract. Deployment will require two input parameters to be specified.

- **_logic**: the address of the implementation contract that the proxy contract will delegate calls to
- **_data**: the encoded function call data for the implementation contract's initialize function

> Note: that the exact names and meaning of the **_logic** and **_data** fields will depend on the contract being used as they are not standardized.

For the proxy contract the **_logic** value is the address of the first implementation of the upgradeable contract you previously deployed (e.g. deploy action "**deploy-uups-box-v1**").

The **_data** value is typically an encoded function call, and allows initializing the storage of the proxy like as a Solidity constructor would. If you need to generate this value for your proxy contract you can use any Web3 SDK or an online tool like [https://abi.hashex.org/](https://abi.hashex.org/) to build the encoded string for your implementation contract. For our contract the initialize function is called "**initialize**" and there are no arguments, giving a **_data** value of "**0x8129fc1c**". The below is the implementation's initialize function that is encoded to derive that **_data** value:

```
[  {    "inputs": [],    "name": "initialize",    "type": "function"  }]
```

Ensure that the required parameters are set correctly. Name the deploy action something that will help you identify it such as "**deploy-uups-proxy**", and then deploy the proxy build.

### Create an API for the upgradeable contract[​](./index.md#create-an-api-for-the-upgradeable-contract "Direct link to Create an API for the upgradeable contract")

Use **Contract manager** to create an API endpoint for our upgradeable contract. We will use the interface from the first implementation of the upgradeable contract as this defines what functions will be available on the API. Provide the configuration for the **Create API endpoint** action as follows:

- Interface: Select the build for the first implementation of the upgradeable contract
- Address: Select **"Choose the address of a proxy deploy action"** and choose the deploy action for the proxy contract (e.g. "**deploy-uups-proxy**")

Click **Next**, provide a name for the API and click **Create**.

Once the action has completed, use the API to query the value stored on the contract using the `/query/retrieve` route, initially this should be the integer value **0**. Then update that value using the `/invoke/store` route, followed by retrieving the stored value again to verify that the value has changed.

### Build and deploy the second implementation for the upgradeable contract[​](./index.md#build-and-deploy-the-second-implementation-for-the-upgradeable-contract "Direct link to Build and deploy the second implementation for the upgradeable contract")

Now we have an initial implementation of our upgradeable contract, suppose we have a new version that introduces new or updates existing functions. For example the following contract adds an **increment** function:

```
// contracts/UUPSBoxV2.sol// SPDX-License-Identifier: MITpragma solidity ^0.8.0;import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";contract BoxV2 is UUPSUpgradeable {   uint256 private _value;   function initialize() initializer public {       __UUPSUpgradeable_init();   }   function _authorizeUpgrade(address newImplementation)       internal       override   {}   // Emitted when the stored value changes   event ValueChanged(uint256 value);   // Stores a new value in the contract   function store(uint256 value) public {       _value = value;       emit ValueChanged(value);   }   // Reads the last stored value   function retrieve() public view returns (uint256) {       return _value;   }   // Increments the stored value by 1   function increment() public {       _value = _value + 1;       emit ValueChanged(_value);   }}
```

Copy the solidity code above and save as a new file (for example **UUPSBoxV2.sol**).

As was done for the first implementation contract use **Contract manager** to create a new build for the above contract. Once the build completes, deploy the contract in a similar manner as the first implementation.

Once the deploy action has succeeded, click into the action to get the contract address of the second implementation contract as this will be needed when upgrading the upgradeable contract.

### Upgrade the contract[​](./index.md#upgrade-the-contract "Direct link to Upgrade the contract")

Contract manager provides capability to be able to invoke any function on a deployed contract. We will use this to call the proxy contract so that the upgradeable contract implementation can be updated.

Using **Contract manager** go to **Actions**, click on **New action** and select **Invoke function**.

Provide the configuration for the invoke function action as follows:

- Build: Select the build for the first implementation of the upgradeable contract (here the UUPS pattern defines the upgrade function on the implementation contract, however, other upgrade patterns may define it on the proxy)
- Address: Select **"Choose the address of a proxy deploy action"** and choose the deploy action for the proxy contract (e.g. "**deploy-uups-proxy**")

Click **Next** and then provide the configuration for the action as follows:

- Function: **upgradeTo**
- FireFly service: Set to the FireFly namespace that was used to deploy the proxy contract
- Keystore key: Select the key that will be used sign the transaction
- Parameters: Set **newImplementation** to the address of the deploy action for the second implementation of the contract

Click **Create** to create the action.

### Update the upgradeable contract API[​](./index.md#update-the-upgradeable-contract-api "Direct link to Update the upgradeable contract API")

The previous invoke function action upgraded the implementation of the deployed contract to a new version on-chain. But the underlying API for the contract does not yet know about any potential updates to that contract's interface. To do so contract manager provides the ability to update an API endpoint.

Using **Contract manager** go to **Actions**, click on **New action** and select **Update API endpoint**.

Provide the configuration for the action as follows:

- FireFly service: Set to the FireFly namespace that was used to deploy the implementation contracts
- API: Select the API for the upgradeable contract that is to be updated
- Interface: Select the build for the new implementation of the upgradeable contract

Click **Update** to create the action.

Once the action has completed, use the updated API and you should observe that there is a new **increment** route `/invoke/increment`. The API has been updated to reflect the current interface of the upgradeable contract. You can use the `/query/retrieve` route to first verify that the value is what was previously set on the contract. Then update that value using the `/invoke/increment` route, and once updated retrieve the stored value again to verify that the value has been incremented.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You have explored how you can use the UUPS pattern in the Kaleido platform to manage the upgrading of deployed contracts. Further updates to the upgradeable contract can be made using the proxy contract to update the implementation of the upgradeable contract.
