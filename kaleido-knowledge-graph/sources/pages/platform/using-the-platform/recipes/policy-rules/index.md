---
title: "Policy rules"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/policy-rules
scraped_at: 2026-07-23T15:54:46.324Z
---

# Policy rules

Express rules that can be enforced off chain as a governance point in an automated flow.

![policy rules](../../../../../assets/docs.kaleido.io/platform/assets/images/policy-rules-130def3876717b623d25c00cf41900e3.png)

- Policy author expresses rules in Rego language
- Rules are evaluated before certain actions are performed by the automation engine
- Rules evaluated against the details of the action, the identity of the actor and current state of the environment

<details>
<summary>Good for</summary>

- Separating the expression of business rules or regulatory constraints from the low-level integration logic
- Same rules language can be used to enforce policies in multiple layers of the stack so that policy author / auditor do not need to learn multiple programming models
- Controlling identity mapping from e.g. OAuth identity to ethereum EOA identity

</details>

<details>
<summary>Works well with</summary>

- Key management
- EIP-712 signing
- Access control
- Activity handling

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- None

</details>

<details>
<summary>Consider alternatives if</summary>

- there is no need to author and administer policy separately, it could be simpler to evaluate rules in-line of the automation in the automation's native programming language.

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Express rules in the [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/) policy language.
- Decisions can be based on the details of the action, the identity of the actor, and current state of the environment.
- Rules are evaluated before certain actions are performed by the automation engine, and can allow/deny further progress.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

Policy definitions are useful in separating the expression of business rules or regulatory constraints from low level integration and programming logic.

Policy in the platform provides the flexibility to enforce any rules that apply to all avaiable inputs to the decision engine. Policies are programmed in the [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/) language.

The Kaleido platform incorporates policy into multiple areas of the platform with 2 distinct categories of policy usage.

Policy enforcing decision making rules:

- [Asset manager policies](../../../digital-assets/tokenization/automation/policies/index.md)
- [Account validation policy](../../../kaleido-platform/key-concepts/accounts/index.md#account-creation)
- [Application validation policy](../../../kaleido-platform/access-management/applications/index.md#authenticating-with-an-oauth-application)

Policy for mapping outputs to perform a task in the platform:

- [Application identity mapping policy](../../../kaleido-platform/key-concepts/identity-providers/index.md#identity-context-mapping-policy)
- [Key constructor policy](../../../web3-middleware/key-management/keycreation/index.md#key-constructors)

This recipe focuses on the former category, primarily in asset manager scenarios.

> For more information on other uses in enforcing decision rules, see the [Identity mapping recipe](../identity-mapping/index.md) and **Application identity and validation**.

## Usage[​](./index.md#usage "Direct link to Usage")

#### Checking if parties are allowed to perform certain actions on a deployed smart contract

There is an asset manager task that automates the execution of invoking a smart contract to mint new tokens, but it needs to perform certain checks before that task attempts the invocation. A policy can be authored to enforce:

- the account minting the tokens is one from an approved list
- the amount of tokens being minted does not exceed some maximum value

The task has 2 steps.

1. Invoke policy step to validate the inputs to the task
2. The subsequenet step to perform an action - for example a FireFly request step that invokes a FireFly API for a deployed smart contract

Approches to enforcing this can vary, but this setup looks to have a generic policy that is agnostic to the underlying task that uses it.

The policy expects to have an input object as follows:

```
{  "account": "<account>",  "amount": "<amount>",  "amount_limit": "<amount_limit>",  "approved_accounts": ["<account_1>", "<account_2>", "<account_3>"]}
```

with the following policy enforcing a set of rules as is required:

```
package mint_action_checkimport future.keywords.indefault allow = falseallow {  input.action in input.approved_actions  input.signer in input.approved_signers}
```

> **Action** In an asset manager, create a new policy using the above policy document and save a new version of that policy.

The policy is now available for use in any task that wants to enforce that a certain action and signer are on a set of approved lists.

For the mint new tokens task, it expects to be invoked with the following input object:

```
{  "amount": "<amount>",  "api_name": "<api_name>",  "signing_key": "<signing_key>",  "to": "<to>"}
```

The **amount**, **signing_key**, and **to** will be inputs to the policy.

This is the complete task definition that uses the policy.

```
steps:  - dynamicOptions:      input: >-        {          "account": input.signing_key,          "amount": input.amount,          "amount_limit": "<amount_limit>",          "approved_accounts": ["<approved_account>"]        }    errorCondition: 'steps.check_inputs_policy.data.allow = false ? "Validation      checks failed" : ""'    name: check_inputs_policy    options:      name: <policy_name>    stopCondition: allow = false    type: invoke_policy  - dynamicOptions:      body: |-        {          "input": {            "amount": input.amount,            "to": input.to          },          "key": input.signing_key        }      path: '"apis/" & input.api_name & "/invoke/mint"'    name: mint_erc_20_token    options:      bodyJSONEncoding: json      namespace: <firefly_namespace>    type: firefly_requestexampleInput: |-  {      "amount": "<example_amount>",      "api_name": "<example_api_name>",      "signing_key": "<example_signing_key>",      "to": "<example_to>"  }
```

This task is setup to run in an environment where:

- there is a smart contract deployed to the blockchain (for example one that implements the [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) or [ERC-721](https://ethereum.org/en/developers/docs/standards/tokens/erc-721/) token standard)
- there is a FireFly API for the deployed contract
- there is a request path on that API of `/invoke/mint` that when invoked will mint tokens to a given `to` account

> **Action** Create a new asset manager task with the above configuration.
>
> Update the following fixed values and then save a new version of the task:
>
> - `<amount_limit>` with the fixed limit that is permitted to be minted in a single mint invocation.
> - `<approved_account>` with a list of one or more accounts that are permitted to mint tokens.
> - `<policy_name>` with the name/id of the policy that was previously created.
> - `<firefly_namespace>` with the name of the FireFly namespace where the contract API resides.
>
> Note: The example input can be updated and used to test the invocation of the task and its behaviour.

You now have a task that has policy enforcement for minting of new tokens to a given account.
