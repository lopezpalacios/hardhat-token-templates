---
title: "Beacon Proxy upgradable smart contracts"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/upgradeable-smart-contracts/beacon-proxy
scraped_at: 2026-07-23T16:09:57.081Z
---

# Beacon Proxy upgradable smart contracts

Upgrade the implementation of a smart contract using beacon and proxy contracts to track and delegate calls to the current implementation.

![Beacon proxy upgradeable smart contracts](../../../../../../assets/docs.kaleido.io/platform/assets/images/beacon-3726a226c529658be18412d5c1d33cda.png)

- User deploys a smart contract
- User deploys beacon contract that sets the deployed contract as the current implementation
- User deploys proxy contract that references the beacon contract
- All calls to the current implementation are proxied through the proxy contract that finds out the current implementation by asking the beacon contract
- User deploys a different smart contract as the new implementation for the upgradeable contract
- Beacon contract is updated with the new implementation
- All subsequent calls are now proxied to the new implementation

<details>
<summary>Good for</summary>

- When you have multiple proxies that reference the same implementation contract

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

- You only have single upgradeable smart contract, look at using the UUPS pattern.

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Compile the first implementation of a smart contract in a Hardhat project.
- Deploy the smart contract, along with the beacon and beacon proxy contracts to manage the implementation of the smart contract.
- Compile and deploy a second implementation of the smart contract.
- Upgrade to the second implementation using the deployed beacon contract.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

The [Beacon Proxy](https://docs.openzeppelin.com/contracts/4.x/api/proxy#beacon) upgrade pattern allows for the updating of the implementation of a smart contract by using a beacon contract that references the implementation, and a proxy contract that references the beacon. It works by intercepting all calls to the proxy contract, that then asks the beacon contract what is the address of the current implementation contract and delegates calls to that implementation.

This recipe will require having a Hardhat project setup to be able to compile the implementation contracts and test the upgrade. This [tutorial](https://hardhat.org/docs/getting-started#getting-started-with-hardhat-3) can be followed to setup an environment and Hardhat project.

The contracts and scripts in this recipe have been adapted from the following OpenZeppelin documentation/tutorials:

- [https://docs.openzeppelin.com/learn/upgrading-smart-contracts](https://docs.openzeppelin.com/learn/upgrading-smart-contracts)
- [https://docs.openzeppelin.com/learn/writing-automated-tests](https://docs.openzeppelin.com/learn/writing-automated-tests)

## Usage[​](./index.md#usage "Direct link to Usage")

### Build and deploy the first implementation for the upgradeable contract[​](./index.md#build-and-deploy-the-first-implementation-for-the-upgradeable-contract "Direct link to Build and deploy the first implementation for the upgradeable contract")

The first implementation of the upgradeable contract is defined as follows:

```
// contracts/BeaconBoxV1.sol// SPDX-License-Identifier: MITpragma solidity ^0.8.0;contract BoxV1 {   uint256 private _value;   // Emitted when the stored value changes   event ValueChanged(uint256 value);   // Stores a new value in the contract   function store(uint256 value) public {    _value = value;    emit ValueChanged(value);    }   // Reads the last stored value   function retrieve() public view returns (uint256) {      return _value;   }}
```

Copy the solidity code above and save as a new file (for example **BeaconBoxV1.sol**) in your Hardhat project under the **contracts** directory.

To compile the contract you will need to run **npx hardhat compile** from within your project. This will create the compiled contract under **artifacts/contracts** directory, where you can locate the ABI and bytecode for the **BeaconBoxV1** contract.

Use **Contract manager** to create a new build for the above contract, select "**Upload ABI and bytecode**" and copy the values from your hardhat project.

Click **Next** and then provide the configuration for the build as follows:

- Name: **Beacon_BoxV1_build**
- Path: Set path to **contracts/beacon** and click **Add**
- Compile settings: Keep the selected default values

Click **Create** to create the build.

Once the build completes, deploy an instance of the contract. Name the deploy action something that will help you identify it such as "**deploy-beacon-box-v1**".

Once the deploy action has succeeded, click into the action to get the contract address as this will be needed when deploying the proxy contract.

### Build and deploy the beacon contract[​](./index.md#build-and-deploy-the-beacon-contract "Direct link to Build and deploy the beacon contract")

The beacon contract will be the used to track the current implementation of our upgradeable contract.

Use **Contract manager** to create a new build for the beacon contract, select "**Import solidity files from GitHub**" and set the value of the URL to be [https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v4.9/contracts/proxy/beacon/UpgradeableBeacon.sol](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v4.9/contracts/proxy/beacon/UpgradeableBeacon.sol). You can click preview to view the solidity code for the contract.

Click **Next** and then provide the configuration for the build as follows:

- Name: **Beacon_build**
- Path: Use the existing path **contracts/beacon**
- Compile settings: Keep the selected default values

Use **Contract manager** to deploy an instance of the beacon contract. Deployment will require an input parameter **implementation_** to be specified. The value is the address of the first implementation of the upgradeable contract you previously deployed (e.g. deploy action "**deploy-beacon-box-v1**").

Ensure that the required parameters are set correctly. Name the deploy action something that will help you identify it such as "**deploy-beacon**", and then deploy the beacon build.

### Build and deploy the beacon proxy contract[​](./index.md#build-and-deploy-the-beacon-proxy-contract "Direct link to Build and deploy the beacon proxy contract")

The beacon proxy contract will be the used to discover and then delegate calls to the current implementation of the upgradeable contract.

Use **Contract manager** to create a new build for the beacon proxy contract, select "**Import solidity files from GitHub**" and set the value of the URL to be [https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v4.9/contracts/proxy/beacon/BeaconProxy.sol](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v4.9/contracts/proxy/beacon/BeaconProxy.sol). You can click preview to view the solidity code for the contract.

Click **Next** and then provide the configuration for the build as follows:

- Name: **Beacon_proxy_build**
- Path: Use the existing path **contracts/beacon**
- Compile settings: Keep the selected default values

Use **Contract manager** to deploy an instance of the beacon proxy contract. Deployment will require two input parameters to be specified.

- **beacon**: the address of the beacon contract that the beacon proxy contract will use to ask what is the address of the current implementation contract
- **data**: the encoded function call data for the implementation contract's initialize function

For the proxy contract the **beacon** value is the address of the beacon contract you previously deployed (e.g. deploy action "**deploy-beacon**").

The **data** value is the encoded function call data for the implementation's initialize function. If you need to generate this value for your beacon proxy contract you can use any Web3 SDK or an online tool like [https://abi.hashex.org/](https://abi.hashex.org/) to build the encoded string for your implementation contract. For our contract the initialize function is called "**store**", has a **uint256** value or **42**. This encoded gives a **data** value of "**6057361d000000000000000000000000000000000000000000000000000000000000002a**". The below is the implementation's initialize function that is encoded to derive that **data** value:

```
[  {    "type": "function",    "name": "store",    "inputs": [      {        "internalType": "uint256",        "name": "initVal",        "type": "uint256"      }    ]  }]
```

Ensure that the required parameters are set correctly. Name the deploy action something that will help you identify it such as "**deploy-beacon-proxy**", and then deploy the beacon proxy build.

### Create an API for the proxy contract[​](./index.md#create-an-api-for-the-proxy-contract "Direct link to Create an API for the proxy contract")

Use **Contract manager** to create an API endpoint for our proxy contract so that it can interact with the implementation contract. We will use the interface from the first implementation of the upgradeable contract as this defines what functions will be available on the API. Provide the configuration for the **Create API endpoint** action as follows:

- Interface: Select the build for the first implementation of the upgradeable contract
- Address: Select **"Choose the address of a proxy deploy action"** and choose the deploy action for the beacon proxy contract (e.g. "**deploy-beacon-proxy**")

Click **Next**, provide a name for the API and click **Create**.

Once the action has completed, use the API to query the value stored on the contract using the `/query/retrieve` route, initially this should be the integer value **42**. Then update that value using the `/invoke/store` route, followed by retrieving the stored value again to verify that the value has changed.

### Build and deploy the second implementation for the upgradeable contract[​](./index.md#build-and-deploy-the-second-implementation-for-the-upgradeable-contract "Direct link to Build and deploy the second implementation for the upgradeable contract")

Now we have an initial implementation of our upgradeable contract, suppose we have a new version that introduces new or updates existing functions. For example the following contract adds an **increment** function:

```
// contracts/BeaconBoxV2.sol// SPDX-License-Identifier: MITpragma solidity ^0.8.0;import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";contract BoxV2 is UUPSUpgradeable {   uint256 private _value;   function initialize() initializer public {       __UUPSUpgradeable_init();   }   function _authorizeUpgrade(address newImplementation)       internal       override   {}   // Emitted when the stored value changes   event ValueChanged(uint256 value);   // Stores a new value in the contract   function store(uint256 value) public {       _value = value;       emit ValueChanged(value);   }   // Reads the last stored value   function retrieve() public view returns (uint256) {       return _value;   }   // Increments the stored value by 1   function increment() public {       _value = _value + 1;       emit ValueChanged(_value);   }}
```

Copy the solidity code above and save as a new file (for example **BeaconBoxV2.sol**) in your Hardhat project under the **contracts** directory.

To test that this is a safe upgrade we will create a test file in our Hardhat project to validate the upgrade.

```
describe("Box", function () {  it("works", async () => {    const Box = await ethers.getContractFactory("Box");    const BoxV2 = await ethers.getContractFactory("BoxV2");    const beacon = await upgrades.deployBeacon(Box);    await upgrades.deployBeaconProxy(beacon, Box, [42], {      initializer: "store",    });    await upgrades.upgradeBeacon(beacon, BoxV2);  });});
```

Copy the javascript code above and save as a new file (for example **Box.js**) in your Hardhat project under the **test** directory. Then run **npx hardhat test** to compile the new contract and test the upgrade.

> Note: Depending upon your current operating system and project setup, you may need to install additional dependencies in your project to successfully run the tests in your Hardhat project.

As was done for the first implementation contract use **Contract manager** to create a new build for the above contract. Once the build completes, deploy the contract in a similar manner as the first implementation.

Once the deploy action has succeeded, click into the action to get the contract address of the second implementation contract as this will be needed when upgrading the upgradeable contract.

### Upgrade the contract[​](./index.md#upgrade-the-contract "Direct link to Upgrade the contract")

> **Note** If you have deployed an upgradeable contract using OpenZeppelin 5.0 or later replace the `upgradeTo` call in the steps below with `upgradeToAndCall`, passing an empty `data` field as the second parameter.

Contract manager provides capability to be able to invoke any function on a deployed contract. We will use this to call the beacon contract so that the upgradeable contract implementation can be updated.

Using **Contract manager** go to **Actions**, click on **New action** and select **Invoke function**.

Provide the configuration for the invoke function action as follows:

- Build: Select the build for the beacon contract (e.g. "**Beacon_build**")
- Address: Select **"Choose the address of a deploy action"** and choose the deploy action for the beacon contract (e.g. "**deploy-beacon**")

Click **Next** and then provide the configuration for the action as follows:

- Function: **upgradeTo**
- FireFly service: Set to the FireFly namespace that was used to deploy the proxy contract
- Keystore key: Select the key that will be used sign the transaction
- Parameters: Set **newImplementation** to the address of the deploy action for the second implementation of the contract

Click **Create** to create the action.

### Create a new API for new contract implementation[​](./index.md#create-a-new-api-for-new-contract-implementation "Direct link to Create a new API for new contract implementation")

The ability to update an existing contract API when the contract implementation has changed is currently only supported for upgradeable contracts using the UUPS pattern.

Create a new contract API for the new implementation that uses the interface from the second implementation of the upgradeable contract. Provide the configuration for the **Create API endpoint** action as follows:

- Interface: Select the build for the second implementation of the upgradeable contract
- Address: Select **"Choose the address of a proxy deploy action"** and choose the deploy action for the beacon proxy contract (e.g. "**deploy-beacon-proxy**")

Click **Next**, provide a name for the API and click **Create**.

Once the action has completed, use this API to observe that there is a new **increment** route `/invoke/increment`. The API reflects the current interface of the upgradeable contract. You can use the `/query/retrieve` route to first verify that the value is what was previously set on the contract for the previous implementation. Then update that value using the `/invoke/increment` route, and once updated retrieve the stored value again to verify that the value has been incremented. You can also still use the API for the previous implementation that will store and retrieve values from the same contract. The only difference is that the newest implementation has the **increment** function.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

You have explored how you can use the Beacon Proxy pattern in the Kaleido platform to manage the upgrading of deployed contracts. Further updates to the upgradeable contract can be made using the beacon contract to update the implementation of the upgradeable contract.
