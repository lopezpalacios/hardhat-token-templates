---
title: "Policy authoring"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/policy-authoring
scraped_at: 2026-07-23T15:54:15.599Z
---

# Policy authoring

The Kaleido platform incorporates policy based decision making and output mapping, into multiple areas of the platform. Policies are written in [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/), which is [Open Policy Agent's](https://www.openpolicyagent.org/) policy language.

To author and validate the correctness of a policy, the Kaleido platform UI offers a policy builder that allows for a visual develop and test user experience.

![Policy builder](../../../../../assets/docs.kaleido.io/platform/assets/images/policy-builder-fc802bff8c9b628e03d1977f000b00ca.png)

The policy builder is comprised of 3 main components.

- A **policy editor** for composing REGO policy documents. A helpful sample policy in the context of the current user task is provided as a starting point. This can be edited, or policy content can be pasted in from another source.
- An editable **test input** editor for providing the relevant inputs that the policy may reference. Test input data must be a valid JSON object. Test input data can also be imported from a `.json` file source.
- A **test output** panel that outputs the results of evaluating the latest policy.

The policy builder can **Evaluate** the current policy so that you can observe the output of its evaluation when provided with the test input.

When the policy is being authored in the context of making an **allow** decision, any evaluation result of a policy will addtionally provide an `allow = true` or `allow = false` statement when evaluating the current policy with the current inputs.
