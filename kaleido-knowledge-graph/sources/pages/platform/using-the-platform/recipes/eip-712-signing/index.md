---
title: "EIP-712 signing"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/eip-712-signing
scraped_at: 2026-07-23T16:09:43.903Z
---

# EIP-712 signing

Validation that one or more parties agree to or endorse a particular set of data or proposed action. ![EIP-712 Signing](../../../../../assets/docs.kaleido.io/platform/assets/images/eip-712-signing-8384adaa31ec848a4b5738d2c59f06b4.png)

- [EIP-712](https://eips.ethereum.org/EIPS/eip-712) is a specification for encoding and signing any package of structured data.
- A package of data is distributed to one or more parties.
- If each party agrees with the contents of the data, then they use a private key to generate a signature.
- All signatures and data packet are collected by the verifier.
- Verifier compares each signature to the data package and recovers the public address used to generate each signature.
- Verifier asserts that all expected signatures are received and they match the expected signer addresses and match the contents of the data package.

<details>
<summary>Good for</summary>

- Pre-approving smart contract transactions in cases where the caller of the function is not the owner of the asset being transacted
- Communicating agreement from single or multiple parties
- On chain validation and recording
- Well known standard so each party can potentially adopt different technology components for off chain verification and signing

</details>

<details>
<summary>Works well with</summary>

- Policy rules evaluation
- Integrating with other technology components that support the EIP-712 format (examples include [MetaMask](https://docs.metamask.io/wallet/how-to/sign-data) and [Fireblocks](https://developers.fireblocks.com/docs/typed-message-signing-ethereum-and-evm-based-networks))

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- On chain validation
- Key management
- Interparty messaging to reliably exchange signatures and data

</details>

<details>
<summary>Consider alternatives if</summary>

- Entities cannot be identified by ethereum address
- Any of the signers to do not have access to private keys associated with their respective ethereum address.

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Define the type structure for the data to be signed.
- Define a domain separator to avoid accidental collisions with signatures intended for other applications.
- Create a task to genarate a signature using a signing key from a key manager service.
- Either create a task or deploy smart contract solidity code to recover the signing address from the signature and validate it against the expected signing address.
- The recovery step needs access to the original data structure.

## Usage[​](./index.md#usage "Direct link to Usage")

When using EIP-712, one of the first decisions to make is whether the signatures are to be validated on chain or off chain. Related to this, is the decision about the specification of the domain separator. The domain separator helps to ensure that a signature that the signer intended to be used for one purpose cannot be re-used for a different purpose.

See [https://eips.ethereum.org/EIPS/eip-712](https://eips.ethereum.org/EIPS/eip-712) for more details on the domain separator and other details about the EIP-712 specification.

### Scenario 1: Off chain validation[​](./index.md#scenario-1-off-chain-validation "Direct link to Scenario 1: Off chain validation")

When the signature is being validated off chain, it would not make sense to include the `chainId` or `verifyingContract` in the domain separator. In this scenario, we only provide a `name` and a `version` for our domain but could optionally add `salt` field to minimise the potential for collision with another domain.

#### Step 1: Decide on the type structures and domain separator

The following task demonstrates the sign and recover steps within the same task. This is not a realistic scenario but it is a helpful starting point to explore the interplay between these 2 steps and to quickly iterate as you decide on the domain separator and the structure of the data to be signed.

```
steps:  - dynamicOptions:      domain: |        {            "name": "MyDomain",            "version": "0.0.1"        }      message: |-        {          "name": "MyToken",          "symbol": "$T"        }    name: sign    options:      address: "<replace>"      primaryType: SimpleStruct      types:        EIP712Domain:          - name: name            type: string          - name: version            type: string        SimpleStruct:          - name: name            type: string          - name: symbol            type: string    type: eip712_sign  - dynamicOptions:      domain: steps.sign.options.domain      message: steps.sign.options.message      primaryType: steps.sign.options.primaryType      signatureRSV: steps.sign.data.signatureRSV      types: steps.sign.options.types    name: recover    options: {}    type: eip712_recoverexampleInput: |-  {  }description: ""
```

> Note:
>
> - The domain separator only includes `name` and `version` because the signature is not being validated in a smart contract.
> - The values for `domain`, `types`, `primaryType` and `message` must be an exact match in the configuration of the `sign` step and the `recover` step. In this case, we simply reference the former from the latter.

Import this yaml to your asset manager service.

Change the value of `address` referenced in this task to an address for a key that is available in the key manager service that is bound to your asset manager service.

Change the domain and message. If you change the structure of either, then you will need to make a corresponding change in the `types` definition. You will likely want to rename `SimpleStruct` to the name of a data type that is more meaningful in your use case. However, you must not rename `EIP712Domain` that type must have that name as per the specification.

#### Step 2: Separate signing and validate steps In a more realistic scenario, the sign and recover steps would be implemented in separate tasks. Name the second task `verify`, as we will also be adding a custom error condition to it. Such as the following:

```
steps:  - dynamicOptions:      domain: |        {          "name": "MyDomain",          "version": "0.0.1"        }      message: |-        {          "name": "MyToken",          "symbol": "$T"        }    name: sign    options:      address: "<replace>"      primaryType: SimpleStruct      types:        EIP712Domain:          - name: name            type: string          - name: version            type: string        SimpleStruct:          - name: name            type: string          - name: symbol            type: string    type: eip712_signexampleInput: |-  {  }description: ""
```

```
steps:  - dynamicOptions:      domain: |        {                "name": "MyDomain",                "version": "0.0.1"        }      message: |-        {          "name": "MyToken",        	"symbol": "$T"        }      signatureRSV: input.signatureRSV    name: recover    options:      primaryType: SimpleStruct      types:        EIP712Domain:          - name: name            type: string          - name: version            type: string        SimpleStruct:          - name: name            type: string          - name: symbol            type: string    type: eip712_recoverexampleInput: >-  {      "signatureRSV": "<replace>"  }description: ""
```

> Note:
>
> - the values for `domain`, `types` and `message` are copied verbatim across these 2 tasks. If you change any of those on either task but do not make the corrsponding change on the other task, then the `recover` step will result in an address that is different to the address that was used for `sign`.
> - the `address` is copied between the 2 tasks. In the `address` option on the `sign` step and on the `errorCondition` field

Create 2 new tasks in your asset manager service and copy the above yaml into the code view.

Evaluate the `sign` task and you should see the output inlcudes a `signatureRSV` field. Copy the contents of that field into the sample input for the `validate` task and evaluate that. You should see it complete with success.

If you inspect the detail output of the `sign` task, you will notice that as well as generating a `signatureRSV`, it also generates a `hash`. This is an intermediary step in the algorithm. First the `hash` is generated for the `types`, `domain` and `message` and then the signature is generated for that `hash`. The `recover` task similarly produces a `hash` then uses that `hash` to recover the address from the signature. So in a working scenario, where the inputs to `sign` and inputs to `recover` match, then the `hash` from both should also be an exact match.

#### Step 3: Explore error conditions Try changing any single detail on one of the tasks and see how that affects the other task. For example:

- change the `name` or `version` value in the `domain`
- add a field to the `EIP712Domain` type. Even if you don't set this field in the domain value, it will still affect the behaviour

Similarly, try making minor modification to the `signatureRSV` value before pasting it into the `validate` task. Try changing one character at the start, middle or end.

If you corrupt the signature in certain ways, (e.g. try deleting or changing some of the characters at the start ), then the `recover` step will be unable to parse the signature and will fail explicitly.

However, for most of the error situations, the recover step itself still manages to recover an address. This is because the signature is still a valid signature format but if the domain, message or types do not match exactly what was specified on the `sign` step then the algorithm will result in a different address. So the `recover` step is not in error. Given that the intent of this task is to *verify*, we really need to make these error conditions more explicit. We can add a custom error condition to cause an error if the wrong address is recovered.

Go to the code view of the `verify` task and replace the yaml with the following, which has the addition of the `errorCondition`.

```
steps:  - dynamicOptions:      domain: |        {          "name": "MyDomain",          "version": "0.0.1"        }      message: |-        {          "name": "MyToken",          "symbol": "$T"        }      signatureRSV: input.signatureRSV    errorCondition: $boolean(steps.recover.data.address = "<replace>")?false:"addresses do not match"    name: recover    options:      primaryType: SimpleStruct      types:        EIP712Domain:          - name: name            type: string          - name: version            type: string        SimpleStruct:          - name: name            type: string          - name: symbol            type: string    type: eip712_recoverexampleInput: >-  {    "signatureRSV": "<replace>"  }description: ""
```

In the `errorCondition` expression replace the text `<replace>` with the address used in the `sign` task.

This error condition will trigger in the cases where the signature was generated by an untrusted party ( i.e. the signing key does not match the address we are verifying against), or if there was a mistake that has lead to `domain`, `message` or `types` being mismatched between the `sign` and `recover` step.

Due to the nature of the algorithms used in EIP-712, it is difficult to distinguish between these cases. Comparing the hash output from `sign` and from `recover` might help with diagnosis of error conditions. If the hash is different than that would normally suggest that one of either `types`, `domain` or `message` was not an exact match between `sign` and `recover`

### Scenario 2: On chain validation[​](./index.md#scenario-2-on-chain-validation "Direct link to Scenario 2: On chain validation")

When the signature is being validated on chain, it is good practice to include `chainId` and `verifyingContract` in the domain separator. In the following example, we use the OpenZeppelin contracts which force the use of `chainId` `verifyingContract`.

#### Step 1: Create the contract Given that the `verfiyingContract` address is included in the domain separator, we need to deploy the contract before we can generate the signature.

Compile and deploy the following solidity to your blockchain

```
pragma solidity ^0.8.20;import {EIP712} from "@openzeppelin/contracts/utils/cryptography/EIP712.sol";import {ECDSA} from "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";contract VerifierUtility is EIP712{    address _verifier;    error VerificationError(address);    bytes32 private constant SimpleStruct =        keccak256("SimpleStruct(string name,string symbol)");    constructor(      string memory domain,      string memory version,      address verifier_    ) EIP712(domain, version) {      _verifier = verifier_;    }    function verify(        string memory name_,        string memory symbol_,        bytes memory signature    ) external view  {        bytes32 structHash = keccak256(            abi.encode(                SimpleStruct,                keccak256(bytes(name_)),                keccak256(bytes(symbol_))            )        );        bytes32 hash = _hashTypedDataV4(structHash);        address signer = ECDSA.recover(hash, signature);        if (signer != _verifier){            revert VerificationError(signer);        }    }    function recover(        string memory name_,        string memory symbol_,        bytes memory signature    ) external view returns(bytes32, address) {        bytes32 structHash = keccak256(            abi.encode(                SimpleStruct,                keccak256(bytes(name_)),                keccak256(bytes(symbol_))            )        );        bytes32 hash = _hashTypedDataV4(structHash);        address signer = ECDSA.recover(hash, signature);        return (hash, signer);    }}
```

Take a note of the contract address and the chain id. If you are deploying to a blockchain on your Kaleido platform, then you can find the chain id from the configuration page of the `network`. If you are using Remix, then the chain id is likely to be `1`.

#### Step 2: Create the signing task

Create a task in your asset manager service and copy the following into the code view:

```
steps:  - dynamicOptions:      domain: |        {          "name": "MyDomain",          "version": "0.0.1",          "chainId": "<replace>",          "verifyingContract":"<replace>"        }      message: |-        {            "name": "MyToken",        	"symbol": "$T"        }    name: sign    options:      address: "<replace>"      primaryType: SimpleStruct      types:        EIP712Domain:          - name: name            type: string          - name: version            type: string          - name: chainId            type: uint256          - name: verifyingContract            type: address        SimpleStruct:          - name: name            type: string          - name: symbol            type: string    type: eip712_signexampleInput: |-  {  }description: ""
```

You will note that it is similar to the task created in Step 2 of Scenario 1, with the exception that `domain` includes 2 additional fields and also that those fields are defined in the `EIP712Domain` type.

Change the value of `address` referenced in this task to an address for a key that is available in the key manager service that is bound to your asset manager service.

Replace the value for `verifyingContract` and `chainId` with the relevant values as per the output of Step 1.

> note: if you are using remix, the `verifyingContract` must be expressed in mixed case checksum (ERC-55) format. If you are using Besu, it should be all lower case. If in doubt, you can invoke the `eip712Domain` function on the deployed contract which will return exactly the value to use when generating the signature ( as per EIP-5267)

If you evaluate this task, you should see a `signatureRSV` value generated.
