---
title: "Smart Contract Management Usage"
source: https://docs.kaleido.io/baas/kaleido-services/smart-contract-management/usage
scraped_at: 2026-07-24T12:49:57.425Z
---

# Smart Contract Management Usage

## Create a Contract Project[​](./index.md#create-a-contract-project "Direct link to Create a Contract Project")

Smart contracts can be compiled and promoted to an environment using Kaleido's smart contract management functionality. In the lefthand navigation of the console, expand the `Networks` section, and access `Shared Assets` -> `Contract Projects`.

![Contract Projects Home](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_projects_home-66f9254a95157769b802febcc91e87c6.png)

- Click `Create Contract Project`.
- Choose the protocol for the project. We will use Ethereum for this example.

![Contract Protocol](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_protocol-55ef45b69474079d4b4904c15a675c27.png)

- Provide a name for the Contract Project (e.g. "Simple Storage").
- Choose how to provide the source code. Kaleido offers three options:
- **Managed compilation from Github**: direct import source code from a public or private Github repository and compile, it will automatically install npm dependencies if `package.json` is found in the imported project. Truffle projects are supported.
- **Upload source**: direct upload of Solidity source file or an archive that includes multiple Solidity source files and their dependencies.
- **Pre-compiled**: compile yourself and upload the ABI and Bytecode
- Refer to the [Ethereum Quick Start](../../../using-kaleido/quick-start-ethereum/first-ethereum/index.md) tutorial for an example of importing a smart contract from a public Kaleido git repository.

![Create Contract Projects](../../../../../assets/docs.kaleido.io/baas/assets/images/create_contract_project-c81ca2812584c8f046f94c36b3844c48.png)

- Choose the preferred type and click `Finish`.
- Now a namespace for your Contract Project exists within your business network.

## Add a New Compilation to Contract Project[​](./index.md#add-a-new-compilation-to-contract-project "Direct link to Add a New Compilation to Contract Project")

Click `New Compilation` to add a contract instance to the project.

![New Compilation](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_new_compilation-d6442ed866222aea135e371c8444c353.png)

Based on the type of contract project you will be taken to the following screens.

### Managed Compilation from Github[​](./index.md#managed-compilation-from-github "Direct link to Managed Compilation from Github")

If you chose **Managed compilation from Github** as the project type, you can import a contract from a public or private Github repository. Simply provide the full URL to the solidity source file. In the case of a private repository, you will need to provide a Github [personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) to authenticate access. If there is more than one contract in the solidity file, you will need to provide the name of the contract that needs to be compiled.

Kaleido will auto detect the compiler version specified in your smart contract file.

![Github Contract](../../../../../assets/docs.kaleido.io/baas/assets/images/github_contract-4ad45eaef95359163cc8cd054dfce87d.png)

### Upload Source[​](./index.md#upload-source "Direct link to Upload Source")

If you chose **Upload source** as the project type, you can upload source file directly using a `.sol` file upload or through a packaged `.zip` archive upload. Click `Select File` and choose the file or zip archive from your local file explorer. After clicking `Upload`, dropdown boxes will appear to select the contract, the compiler and EVM version. Then click `Finish` to generate the compilation.

If you use a `.zip` archive file to upload a large number of Solidity source files, note that the size limit is **10MB**. In practical terms, this means if you are using a Truffle project to develop your smart contracts, you can't simply zip up the project and upload. This is because a Truffle project archive will exceed this size limit with dependencies installed. We recommend you choose the **Managed Compilation from Github** option as the project type for your Truffle based smart contracts. Another option is choosing the **Pre-compiled** project type and manually specifying the ABI and bytecode for your contracts resulting from `truffle compile`.

![Contract Direct](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_direct-b0b404073036ed6b3d075e0a50751a92.png)

![Contract File Upload](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_file_upload-3c339edc068cff998f927ae0543f0fba.png)

### Pre-compiled[​](./index.md#pre-compiled "Direct link to Pre-compiled")

If you chose **Pre-compiled** as the project type, you can compile the contract yourself and paste the compiled bytecode, ABI and devdocs (optional). Then click `Finish`.

![Contract Metadata](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_metadata-986b96b0d1f4c8576f51fefc626b7124.png)

## Promote Contract to Environment[​](./index.md#promote-contract-to-environment "Direct link to Promote Contract to Environment")

After uploading or importing your source code, you will be shown the `Compilation Details` of the contract.

If the compilation fails, you can delete the compilation object and iterate on your source code or raw metadata to attempt a subsequent compilation.

![Compilation Details](../../../../../assets/docs.kaleido.io/baas/assets/images/compilation_details-2ad2bdfaedba26b3dd0e37ed5912d51c.png)

Upon a successful compilation, you have the ability to "promote" the contract to an environment. The `Compilations` tab in the `Contract Project Details` page will list all the compiled contracts (successful and failed). You can click on any successfully compiled contract to promote it to an environment. You can optionally delete any failed compilations.

![Contract Compilations](../../../../../assets/docs.kaleido.io/baas/assets/images/contract_compilations-879533c819a90f54004b1163bf2ad720.png)

Click on the compilation you would like to promote. In the ` Compilation Details ` page, click `Promote to Environment` or select the specific environment from the right side of the screen. If you do not have an environment within your business network, you will need to create one in order to promote the compilation. Refer to the [Ethereum Quick Start](../../../using-kaleido/quick-start-ethereum/first-blockchain/index.md) tutorial for a quick walkthrough on creating your first environment.

On the `Promote the Compilation to an Environment` page, give a friendly name for the gateway API endpoint and select the environment to which you would like to promote the contract. Then click `Finish`.

![Promote Screen](../../../../../assets/docs.kaleido.io/baas/assets/images/promote_screen-5bf6353963866c91246921b48b4a80d6.png)

Once the contract is promoted to the selected environment, you can see the `Gateway API Details` page. Here you can deploy the contract to a node using the `Deploy Instance` or `View Gateway API` buttons. Both of these buttons will prompt you to select the node that will receive the incoming transaction(s) and they will also open an interactive Swagger Interface for you to interact with the contract. The `Deploy Instance` screen will only expose the root `POST` method, while the `View Gateway API` will show all smart contract methods within your source.

To instantiate a Gateway API (e.g. a specific compilation) make use of the root `POST` method within your Swagger interface and input any required arguments to the constructor in the body of your REST API call.

- Use the `kld-from` parameter to enumerate the account you want to sign the transaction. The populated address is the default Ethereum account on the node you are viewing the APIs through.
- Use the `kld-register` parameter to apply a human-friendly naming convention to your smart contract instance. For example, `simplestorage123`.

Again, you can refer to the [Ethereum Quick Start](../../../using-kaleido/quick-start-ethereum/first-ethereum/index.md) for more details on the REST API Gateway parameters.

![Gateway API Details](../../../../../assets/docs.kaleido.io/baas/assets/images/gateway_api_details-500063a2ec9ca1d7189b676491f8b82a.png)

Once a Gateway API (e.g. a specific compilation) has been deployed, you will have what Kaleido refers to as an "instance" of that compilation. You can generate multiple smart contract instances within a Gateway API. For example, you may want to use the same source code, but compartmentalize the state across different departments or geographies.

![SCM Instance](../../../../../assets/docs.kaleido.io/baas/assets/images/scm_instance-f495f7f53bdd29a15e799d305e477774.png)

Expand the ellipsis next to your instance to interact with the smart contract.
