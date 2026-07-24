---
title: "Automation & policies"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/overview
scraped_at: 2026-07-23T16:09:19.754Z
---

# Automation & policies

The Asset manager includes a built-in automation and policy engine for building event-driven workflows over tokenized assets. It provides reliable event streaming, programmable task execution, and Rego-based policy enforcement — enabling teams to build indexing pipelines, issuance workflows, compliance checks, and any other programmable logic that reacts to on-chain or off-chain activity.

## Key capabilities[​](./index.md#key-capabilities "Direct link to Key capabilities")

### Listeners & subscriptions[​](./index.md#listeners--subscriptions "Direct link to Listeners & subscriptions")

Subscribe to on-chain events and off-chain data sources. Listeners feed the trigger and task systems, providing a reliable, ordered stream of activity.

You can learn more in the [Listeners & subscriptions](../listeners/index.md).

### Automated triggers[​](./index.md#automated-triggers "Direct link to Automated triggers")

Define conditions under which tasks are automatically invoked, connecting the event stream to your business logic.

You can learn more in the [Automated triggers](../triggers/index.md).

### Tasks[​](./index.md#tasks "Direct link to Tasks")

Sequences of steps that orchestrate policy execution, connector operations, transaction signing, and arbitrary API calls. The primary unit of programmable logic in the platform.

You can learn more in the [Tasks](../tasks/index.md).

### Steps[​](./index.md#steps "Direct link to Steps")

The individual building blocks of tasks: HTTP calls, policy checks, signing operations, connector invocations, and more.

You can learn more in the [Steps](../steps/index.md).

### Async task invocations[​](./index.md#async-task-invocations "Direct link to Async task invocations")

Manage long-running task executions with reliable at-least-once semantics and idempotency guarantees.

You can learn more in the [Async task invocations](../asyncinvocations/index.md).

### Policies[​](./index.md#policies "Direct link to Policies")

Rego-based policy enforcement for asserting rules over your data — from KYC participant lists to asset circulation limits to issuance conditions.

You can learn more in the [Policies](../policies/index.md).

### Variables[​](./index.md#variables "Direct link to Variables")

Reusable configuration and state that can be shared across tasks, steps, and policy rules.

You can learn more in the [Variables](../variables/index.md).

### Policy reference[​](./index.md#policy-reference "Direct link to Policy reference")

Type reference for policy and policy version resources.

You can learn more in the [Policy reference](../reference-policy/policy/index.md).
