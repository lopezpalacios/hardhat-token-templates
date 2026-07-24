---
title: "CI/CD Pipeline View"
source: https://docs.kaleido.io/platform/web3-middleware/smart-contract-management/ci-cd-pipeline
scraped_at: 2026-07-23T16:11:02.686Z
---

# CI/CD Pipeline View

Your production smart contracts need to be managed just like any other application source code.

[![CI/CD Pipeline View](../../../../../assets/docs.kaleido.io/platform/assets/images/solidity_ci_cd_pipeline-88f47add572b7e25630f33a6ee42f0b3.png)](https://docs.kaleido.io/platform/images/solidity_ci_cd_pipeline.png/)

You need to cover the full lifecycle of your code including:

1. Local development - efficiently developing and unit testing your code
2. Build management - creating known levels of source and binary
3. Artifact management - storing the bytecode and ABI
4. API generation - managing multiple smart contract ABI versions
5. Deployment & upgrade - to one or many instances & blockchains
6. Promotion - dev, test, stage, prod

In this article we discuss how you can use the Smart Contract Management and API Generation features of Kaleido to manage your smart contracts at scale through this lifecycle.

We provide one end to end illustrative approach, noting you are expected to adapt this to your own CI/CD pipeline tooling, and coding standards.

## Local Development[​](./index.md#local-development "Direct link to Local Development")

We encourage the use of a smart contract development framework that includes strong unit testing.

> The most popular framework for Ethereum smart contracts is [Hardhat](https://hardhat.org/)

The nature of smart contracts means you will almost certainly generate multiple different smart contract modules, which can either be deployed as a single versioned & upgradable unit, or as multiple distinct modules of function that can be optionally combined.

Your smart contract logic is likely to be sophisticated and modular, noting common patterns including:

- [UUPS upgradable smart contracts](../../../using-the-platform/recipes/upgradeable-smart-contracts/uups/index.md)
- [Beacon Proxy upgradable smart contracts](../../../using-the-platform/recipes/upgradeable-smart-contracts/beacon-proxy/index.md)

You might need to deploy many instances of your smart contract, such as a settlement smart contract that is deployed for each business transaction.

In these cases we encourage the use of a *factory* smart contract to efficiently generate the proxy instances of your smart contract. This means by only knowing the single address of the factory smart contract you can initiate deployment of many instances, with different addresses, configuration and even combinations of modular function.

The common feature of all these approaches to development are that:

- The binary smart contract code will be deployed separately on chain to the instances that use them
- Upgrade will be a combination of deploying new code to the blockchain, and invoking upgrade functions
- You will need to manage *keys* for theses deployment operations in each environment

## Continuous integration (CI)[​](./index.md#continuous-integration-ci "Direct link to Continuous integration (CI)")

The standard practice you use for building other enterprise source code should be applied to your smart contract code:

- Committing to your source code repository branches, triggers appropriate build & tests
- You can use your existing pipeline automation tool
- The output of these builds is stored in a suitable artifact registry
- Kaleido Smart Contract Management is designed for this

Like with any artifact registry, you need to ensure you organize your builds so they are appropriately classified and contain the right pointers back to your build.

> Each build has a `bytecodedigest`

We encourage that the `path` of the `build` includes:

1. The project - grouping all versions of a project
2. The version - grouping all smart contract modules within each version
3. The module - the individual deployable bytecode and ABI definition

**Example API call to submit a build to your smart contract manager**

`POST` `https://<kaleido-instance>.com/endpoint/<env>/<scm-svc>/rest/api/v1/builds`

```
{  // The build name  "name": "module_a",  // Under a path that is specific to the project and version  "path": "project_a/v1.2.3.999",  // Provide upstream compilation data with precision (examples only)  "compilationMetadata": {    "buildLink": "https://mybuildsystem.example.com/builds/0011223344",    "scmCommit": "e3c9b8d8904cfeee1f39ba407afac23f7a49074f",    "sourceLink": "https://github.com/my/project/blob/e3c9b8d8904cfeee1f39ba407afac23f7a49074f/contracts/ModuleA.sol"  },  // The ABI will be used by the block explorer to decode events and function calls  "abi": [{"type":"function","name":"doThings"}],  // We encourage you to also upload the devDocs for promotion and reference too  "devDocs": {},  // An MD5 "bytecodeDigest" is generated automatically for you from the bytecode  "bytecode": "0xaabbccddeeff",  // Details of the build to allow reproduction of exactly the same bytecode later if required  "evmVersion": "london",  "optimizer": {    "enabled": true,    "runs": 0,    "viaIR": true  },  "solcVersion": "0.8.23+commit.f704f362.Linux.g++"}
```

## Continuous Deployment (CD)[​](./index.md#continuous-deployment-cd "Direct link to Continuous Deployment (CD)")

Deployment is actually three phases for smart contracts in any given environment:

1. Generate an API in the environment for applications to use to interact with the smart contract
2. Deploy the bytecode packages to the blockchain
3. Update references (proxy/beacon) to point at the new code

Steps (1) and (2) need only to be performed *once* for each module of code, per blockchain.

Step (3) might need to be performed once or multiple times, depending on your on-chain management approach to the instances of the smart contract in your environment, and how you roll out upgrades to the logic in those smart contract instances.

### API generation in Hyperledger FireFly[​](./index.md#api-generation-in-hyperledger-firefly "Direct link to API generation in Hyperledger FireFly")

Deploying a new version to Hyperledger FireFly to represent an ABI is actually three API calls:

**Convert the Ethereum ABI into a FireFly Interface (FFI)**

`POST` `/contracts/interfaces/generate`

```
{  "name": "project_a.module_b",  "version": "v1.2.3.999",  "namespace": "ff1",  "input": {    "abi": [ /* the ABI for your build in smart contract manager */ ],    "devDocs": { /* the ABI for your build in smart contract manager */ }  }}
```

**Use the output to create a contract interface**

The output of the generation of the FFI is a contract interface JSON you can pass directly to:

`POST` `/contracts/interfaces`

**Create a new API linking to your contract interface**

Create an API that allows you to interact with *any smart contract instance* on the blockchain that conforms to that ABI interface.

> Note the `location.address` field should be **omitted** as you want to be able to supply the smart contract address on each API call to invoke a smart contract, rather than hard-coding a single smart contract address into the API. A potential exception is a factory smart contract, if you are going to create a singleton and want to store the address for that signature in the FireFly API.

`POST` `/apis`

```
{  // Point to the interface created  "interface": {    "name": "project_a.module_b",    "version": "v1.2.3.999"    // alternatively to name&version you can use "id"  },  // Give a fully qualified name for your API path  "name": "project_a.module_b.v1.2.3.999"}
```

In the result you will see details of your API URLs.

### Smart contract deployment via Hyperledger FireFly[​](./index.md#smart-contract-deployment-via-hyperledger-firefly "Direct link to Smart contract deployment via Hyperledger FireFly")

Deployment of bytecode to the blockchain is a transaction like any other Ethereum transaction, and requires use of a signing key.

The key here is attesting to the validity of the bytecode, and paying for the gas of installation of that bytecode to the blockchain (in a non-zero gas price chain). However, in an upgradable/proxy/beacon pattern it is not resulting in any change immediately to the code that will be used in smart contacts.

```
{    // The bytecode you want to deploy, from the smart contract manager build	"contract": "0xdeadbeef",    // The ABI is passed in on the definition, particularly containing the constructor definition	"definition": [		{			"inputs": [				{					"internalType": " uint256",					"name": "x",					"type": "uint256"				},				{					"internalType": " address",					"name": "y",					"type": "address"				},				{					"internalType": " string",					"name": "z",					"type": "string"				}			],			"outputs": [],			"type": "constructor"		}	],    // The parameters are passed as an array	"params": [		4276993775,		"0x5f906824E562B6a0F278D910D388728b833a43bB",		"some-text"	],    // The key is passed as a reference to your KMS system	"key": "kld:///keystore/hd1/key/key1"}
```

### Upgrade of your proxies and smart contracts[​](./index.md#upgrade-of-your-proxies-and-smart-contracts "Direct link to Upgrade of your proxies and smart contracts")

The smart contract functions for upgrade should be invoked just like any other smart contract, using the API that was generated for that smart contract.

However, the keys you use will be dependent on the security of your individual smart contract. These are sensitive keys as they change the behavior of your smart contract code.

## Promotion[​](./index.md#promotion "Direct link to Promotion")

A production deployment pipeline will consist of many stages beyond the initial continuous deployment (CD) environment.

Each of these Kaleido environments will have:

- Kaleido Smart Contract Manager - requiring artifact deployment of builds
- Hyperledger FireFly - with connectivity to one or more blockchains, requiring FFI and API creation
- Kaleido Key Management System - with access to different keystores with different keys, to use for deploy & upgrade

Kaleido provides APIs, a Terraform provider to aid your promotion pipeline automation in promoting the artifacts and APIs that are able to promoted directly as binaries.

Kaleido also provides a Workflow Engine to aid orchestration of the blockchain transactions required to deploy and upgrade smart contracts on-chain.

## Tracking blockchain transactions back to code builds[​](./index.md#tracking-blockchain-transactions-back-to-code-builds "Direct link to Tracking blockchain transactions back to code builds")

A promotion pipeline should be a funnel, where the initial development CD environment contains all builds that might make it to downstream environments. At each stage a smaller number of builds are promoted.

When this practice is followed, it means that the bytecode in production will exist in your development environment artifact registry, as part of your Smart Contract Management service, and linked back to the exact builds/commits that generated that artifact.

Every build is tagged with an MD5 hash of the `bytecode` that is searchable.

Ethereum blockchains provide features by which you can query at runtime to find the exact version of a smart contract that is running, by downloading the original bytecode.

- [eth_getCode](https://ethereum.org/developers/docs/apis/json-rpc/#eth-getcode) - returns the `bytecode` installed to a particular address
- [eth_getStorageAt](https://ethereum.org/developers/docs/apis/json-rpc/#eth-getstorageat) - allows you to query storage slots for proxy contracts, to determine the location of the bytecode in use

> The Kaleido block explorer performs this automatically for standard patterns including ERC-1967 Proxy Storage Slots
