---
title: "Blockchain application firewall"
source: https://docs.kaleido.io/platform/chain-infrastructure/evmgateways/baf
scraped_at: 2026-07-23T15:53:30.526Z
---

# Blockchain application firewall

Fine-grained permissions control which JSON-RPC methods each application credential can use through a Blockchain application firewall (BAF) gateway. Instead of a single static allowlist applied to every caller, the gateway evaluates a [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/) policy on every request. The policy decides per credential which methods, contracts, and signing keys are allowed.

For an introduction to BAF gateways and the surrounding terms (BAF stack, internal gateway, Blockchain network), see the [overview](../overview/index.md). For ready-to-use Rego examples, see [Policy examples](../policy-examples/index.md).

## Components involved[​](./index.md#components-involved "Direct link to Components involved")

| Component | Role |
| --- | --- |
| **API gateway** | The platform edge. Authenticates the caller, attaches an identity header, and proxies the request to the BAF gateway. |
| **BAF gateway** | The EVM gateway running inside the BAF stack. Performs a default allowlist check, calls the policy decision point, and proxies allowed requests to a backend node. |
| **Access Manager** | The policy decision point (PDP). Receives the JSON-RPC request and the caller identity, evaluates the Rego policy bound to that credential, and returns an `allow` decision. |
| **EVM node** | The backend that ultimately serves the JSON-RPC call. The BAF gateway selects from routable nodes on the network. The node can be Besu or any other EVM-compatible node type. |

## Request flow[​](./index.md#request-flow "Direct link to Request flow")

For every request, the BAF gateway:

1. Looks up the Rego policy bound to the caller's application and identity.
2. Builds an OPA input from the JSON-RPC request and evaluates the policy.
3. Proxies the request to a backend node if `allow` resolves to `true`. Otherwise returns `403`.

A policy denial is a `403` with a JSON-RPC error body. A policy decision engine failure (Access Manager unreachable, malformed Rego) is a `503`. The gateway fails closed in that case. See [JSON-RPC error codes](./index.md#json-rpc-error-codes) below.

## Policy input[​](./index.md#policy-input "Direct link to Policy input")

The OPA input mirrors the JSON-RPC request body. The policy receives `input.method` and `input.params` exactly as they appear in the request:

```
{    "method": "eth_sendTransaction",    "params": [{        "from": "0xba080422f5169f77d6ae2d01a9c3b046ba6946f0",        "to": "0x6aca70e6aa7d3a2ab217f500e06b12c8d4422304",        "data": "0xe5c19b2d..."    }]}
```

The policy must set a top-level `allow` variable to `true` or `false`. Every Rego policy should declare `default allow := false` so that any unhandled method is denied.

### Identity fields[​](./index.md#identity-fields "Direct link to Identity fields")

Access Manager enriches the input with identity fields before evaluating the policy:

| Field | Contents |
| --- | --- |
| `input.identity_uri` | The platform URI of the caller, for example `kld://app/<id>`. |
| `input.upstream_identity` | The original credential identifier (API key id, JWT subject). |
| `input.identity_context` | A map of additional claims attached to the credential. |

Most policies key their decisions off the request itself (`input.method`, `input.params`) rather than the identity, because the policy is already bound to a specific application credential. The identity fields are only needed when the same policy is shared across multiple credentials and per-credential branches are required.

## Writing policies[​](./index.md#writing-policies "Direct link to Writing policies")

Policies are written in Rego using `import rego.v1`. Each `allow if { ... }` block is evaluated independently. The request is allowed if any block evaluates to `true`.

A runtime type error in a single block (for example, calling `lower()` on an array) fails the entire evaluation, even if a different block would otherwise have allowed the request. Every rule body must be type-safe for all possible inputs.

Built-in functions used in most gateway policies:

- `lower(string)`: case-normalize Ethereum addresses before comparison. Addresses can arrive checksummed.
- `is_string(x)`, `is_array(x)`, `is_null(x)`: guard against type mismatches when the same JSON-RPC field can have different types.
- `x in set`: set membership check.
- `every x in collection { ... }`: require all elements to satisfy a condition.

## What policies can control[​](./index.md#what-policies-can-control "Direct link to What policies can control")

| Dimension | How | Example |
| --- | --- | --- |
| **RPC method** | `input.method == "eth_call"` or `input.method in allowed_set` | Allow only read methods. |
| **Target contract** | `lower(input.params[0].to) in allowed_contracts` | Restrict `eth_call` and `eth_sendTransaction` to specific contracts. |
| **Signing key** | `lower(input.params[0].from) in allowed_signers` | Only allow transactions from known keys. |
| **Contract deployment** | Check whether `to` is present in `eth_sendTransaction` | Deny or allow contract creation. |
| **Log query address** | `lower(input.params[0].address) in allowed_contracts` | Restrict `eth_getLogs` to specific contracts. |
| **Log query topics** | `input.params[0].topics[0] in allowed_event_signatures` | Restrict which event types can be queried. |
| **Multi-address arrays** | `every addr in input.params[0].address { ... }` | Prevent forbidden contracts from being smuggled into array-form queries. |
| **Filter creation** | Apply the same address and topic rules to `eth_newFilter` | Control what filters can be created. See [Filter API considerations](./index.md#filter-api-considerations). |

For complete copy-pasteable policies covering these dimensions, see [Policy examples](../policy-examples/index.md).

## Filter API considerations[​](./index.md#filter-api-considerations "Direct link to Filter API considerations")

The Ethereum JSON-RPC API has two ways to query logs:

1. **`eth_getLogs`**: filter criteria (`address`, `topics`, `fromBlock`, `toBlock`) are inline in every request. The gateway can inspect and enforce policy on every call.
2. **`eth_newFilter`** plus **`eth_getFilterChanges`** or **`eth_getFilterLogs`**: the filter criteria are sent once during `eth_newFilter`. Subsequent polling calls only contain an opaque filter id (for example, `params: ["0x16"]`). The gateway cannot inspect what the filter covers from the polling request alone.

This makes `eth_getFilterChanges` a policy blind spot unless `eth_newFilter` is gated with the same rules. Two strategies:

| Strategy | Approach |
| --- | --- |
| **Gate filter creation** | Apply the same address and topic restrictions to `eth_newFilter`, then allow `eth_getFilterChanges` and `eth_getFilterLogs` unconditionally. Safe because only permitted filters can exist. |
| **Block the filter API** | Deny `eth_newFilter`, `eth_getFilterChanges`, and `eth_getFilterLogs` entirely. Force callers to use `eth_getLogs` for all log queries. Simpler but less flexible. |

The "Full policy" in [Policy examples](../policy-examples/index.md#example-3-full-policy-with-log-query-enforcement) demonstrates the gate-filter-creation strategy.

## Common pitfalls[​](./index.md#common-pitfalls "Direct link to Common pitfalls")

**Type errors from unguarded `lower()` calls.** The `address` field in `eth_getLogs` can be a string or an array. A rule that calls `lower(input.params[0].address)` without first checking `is_string(input.params[0].address)` will crash with a type error when `address` is an array. OPA evaluates all rule bodies, so a type error in any body fails the entire evaluation, even if another body would have resolved the decision.

**Checking only `params[0]`.** Most JSON-RPC methods use a single params object, but iterating with `every f in input.params` is defensive and handles edge cases correctly.

**Forgetting to lowercase addresses.** Ethereum addresses can arrive in EIP-55 checksummed form (mixed case). Always use `lower()` before comparing against an allowlist that uses lowercase addresses.

## JSON-RPC error codes[​](./index.md#json-rpc-error-codes "Direct link to JSON-RPC error codes")

When a request is denied or fails, the gateway returns standard JSON-RPC errors with platform-specific codes for the FGP outcomes:

| Code | HTTP | Meaning |
| --- | --- | --- |
| `-32600` | 400 | Invalid request shape. |
| `-32601` | 404 | Method not in the gateway's frontend config. |
| `-32602` | 400 | Invalid params. |
| `-32003` | 403 | Policy explicitly denied the request. |
| `-32004` | 503 | Policy decision point unavailable (fail-closed). |
| `-32603` | 500 | Internal gateway error. |

`-32003` and `-32004` distinguish "the credential cannot do this" from "the policy engine is temporarily unavailable". Treat `-32004` as transient and retry with backoff. Treat `-32003` as a hard denial.

## Custom denial messages[​](./index.md#custom-denial-messages "Direct link to Custom denial messages")

A Rego policy can include a custom `deny_reason` alongside `allow := false` to surface a meaningful message back to the caller:

```
deny_reason := "Contract address is not on this credential's allowlist" if {    input.method == "eth_sendTransaction"    not lower(input.params[0].to) in allowed_contracts}
```

The reason is propagated into the JSON-RPC error message body, so the calling application can present a useful message to its end user.

## Address normalization[​](./index.md#address-normalization "Direct link to Address normalization")

The gateway does not normalize addresses. Whatever the caller sent is what the policy receives. Always call `lower()` on addresses in the policy before comparing against an allowlist. For raw transactions decoded by the gateway (`decodeRawTransactions: true`), the decoded `from` and `to` are also lowercase hex with `0x` prefix.

## Policy testing[​](./index.md#policy-testing "Direct link to Policy testing")

Access Manager exposes a dry-run endpoint that evaluates a policy against a sample input without affecting the real policy:

```
POST /api/v1/service-access/{serviceId}/policies/evaluate
```

The body carries the Rego source and a sample input. The response reports what `allow` resolved to and any `deny_reason`. The platform UI uses this same endpoint for the policy editor's "Evaluate" feature.

This endpoint is the right place to validate policy changes before applying them and to debug "why was this denied" reports from applications.
