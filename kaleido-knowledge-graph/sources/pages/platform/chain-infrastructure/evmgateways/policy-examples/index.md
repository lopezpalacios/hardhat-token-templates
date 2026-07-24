---
title: "Policy Examples"
source: https://docs.kaleido.io/platform/chain-infrastructure/evmgateways/policy-examples
scraped_at: 2026-07-23T15:53:29.234Z
---

# Policy Examples

Reference Rego policies for BAF EVM gateways. Each example is a complete, valid policy. Copy it into a service-access permission and adjust the contract addresses and signing keys.

For the underlying concepts and the full input schema, see [Blockchain application firewall](../baf/index.md). For the deployment model that hosts these policies, see the [overview](../overview/index.md).

## Example 1: Read-only access[​](./index.md#example-1-read-only-access "Direct link to Example 1: Read-only access")

The simplest useful policy. Allows a fixed set of read methods and denies everything else.

```
package gateway_permissionimport rego.v1default allow := falseread_methods := {    "eth_blockNumber", "eth_chainId", "net_version",    "eth_gasPrice", "eth_getTransactionReceipt",    "eth_getBlockByHash", "eth_getBlockByNumber",    "eth_getTransactionByHash", "eth_call",}allow if {    input.method in read_methods}
```

Write methods (`eth_sendTransaction`, `eth_sendRawTransaction`) and admin methods are rejected because they are not in `read_methods` and `default allow := false` denies everything that is not explicitly allowed.

## Example 2: Contract-scoped access[​](./index.md#example-2-contract-scoped-access "Direct link to Example 2: Contract-scoped access")

Restricts a credential to interacting with specific contracts and signing keys. Read methods are unrestricted. Writes are locked to an allowlist of contracts and signers.

```
package gateway_permissionimport rego.v1default allow := falseallowed_contracts := {"0x6aca70e6aa7d3a2ab217f500e06b12c8d4422304"}allowed_signers := {"0xba080422f5169f77d6ae2d01a9c3b046ba6946f0"}read_methods := {    "eth_blockNumber", "eth_chainId", "net_version",    "eth_gasPrice", "eth_getTransactionReceipt",}allow if {    input.method in read_methods}allow if {    input.method == "eth_call"    lower(input.params[0].to) in allowed_contracts}allow if {    input.method == "eth_sendTransaction"    lower(input.params[0].from) in allowed_signers    lower(input.params[0].to) in allowed_contracts}allow if {    input.method == "eth_getLogs"    is_string(input.params[0].address)    lower(input.params[0].address) in allowed_contracts}allow if {    input.method == "eth_getLogs"    is_array(input.params[0].address)    every addr in input.params[0].address {        is_string(addr)        lower(addr) in allowed_contracts    }}
```

This policy prevents the credential from:

- Calling or querying contracts outside the allowlist.
- Sending transactions from signing keys it does not own.
- Deploying new contracts. A missing `to` field means `eth_sendTransaction` fails the `to in allowed_contracts` check.

## Example 3: Full policy with log query enforcement[​](./index.md#example-3-full-policy-with-log-query-enforcement "Direct link to Example 3: Full policy with log query enforcement")

A comprehensive policy that handles the ways `eth_getLogs` can be called, including array addresses, topic filtering, and the filter API family.

`eth_getLogs` accepts `address` as a single string or an array of addresses. A policy that does not handle both forms can be bypassed by switching to the array form. Topic entries can be strings, `null` (wildcard), or arrays (OR conditions), and each form needs to be handled.

```
package gateway_permissionimport rego.v1default allow := falseallowed_contracts := {"0x6aca70e6aa7d3a2ab217f500e06b12c8d4422304"}allowed_signers := {"0xba080422f5169f77d6ae2d01a9c3b046ba6946f0"}# ERC-20 Transfer and Approval event signaturesallowed_event_signatures := {    "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",    "0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925",}read_methods := {    "eth_blockNumber", "eth_chainId", "net_version",    "eth_gasPrice", "eth_getTransactionReceipt",}# ---- Helpers ----filter_address_ok(f) if {    is_string(f.address)    lower(f.address) in allowed_contracts}filter_address_ok(f) if {    is_array(f.address)    count(f.address) > 0    every addr in f.address {        lower(addr) in allowed_contracts    }}topic_entry_ok(entry) if {    is_null(entry)}topic_entry_ok(entry) if {    is_string(entry)    lower(entry) in allowed_event_signatures}topic_entry_ok(entry) if {    is_array(entry)    count(entry) > 0    every t in entry {        lower(t) in allowed_event_signatures    }}filter_topics_ok(f) if {    not f.topics}filter_topics_ok(f) if {    count(f.topics) == 0}filter_topics_ok(f) if {    count(f.topics) > 0    every entry in f.topics {        topic_entry_ok(entry)    }}# ---- Rules ----allow if {    input.method in read_methods}allow if {    input.method == "eth_call"    lower(input.params[0].to) in allowed_contracts}allow if {    input.method == "eth_sendTransaction"    lower(input.params[0].from) in allowed_signers    lower(input.params[0].to) in allowed_contracts}# eth_getLogs: every filter object must pass address and topic checksallow if {    input.method == "eth_getLogs"    every f in input.params {        filter_address_ok(f)        filter_topics_ok(f)    }}# eth_newFilter: same restrictions as eth_getLogsallow if {    input.method == "eth_newFilter"    every f in input.params {        filter_address_ok(f)        filter_topics_ok(f)    }}# Filter polling is safe to allow because eth_newFilter is gated aboveallow if { input.method == "eth_getFilterChanges" }allow if { input.method == "eth_getFilterLogs" }allow if { input.method == "eth_uninstallFilter" }
```

This policy enforces:

- **Address form handling.** `is_string` and `is_array` guards prevent `lower()` type errors and block callers from smuggling a forbidden contract into an array-form `address` field.
- **Topic allowlist.** Only Transfer and Approval events can be queried. Other events emitted by the contract (admin or governance events, for example) are blocked.
- **Null topic wildcards.** `null` entries in the topics array (meaning "any value at this position") are explicitly allowed.
- **OR-form topics.** Topic entries like `["0xaaa...", "0xbbb..."]` (meaning "either of these") have each alternative validated.
- **All params checked.** `every f in input.params` iterates all filter objects, not just the first.
- **Safe filter polling.** `eth_getFilterChanges` and `eth_getFilterLogs` only return data for filters created via `eth_newFilter`, which is itself gated, so polling is safe to allow unconditionally.

## Example 4: Custom denial messages[​](./index.md#example-4-custom-denial-messages "Direct link to Example 4: Custom denial messages")

Surface a meaningful error back to the application by setting a `deny_reason` alongside `allow := false`:

```
package gateway_permissionimport rego.v1default allow := falseallowed_contracts := {"0x6aca70e6aa7d3a2ab217f500e06b12c8d4422304"}allow if {    input.method == "eth_sendTransaction"    lower(input.params[0].to) in allowed_contracts}deny_reason := "Contract address is not on this credential's allowlist" if {    input.method == "eth_sendTransaction"    is_string(input.params[0].to)    not lower(input.params[0].to) in allowed_contracts}deny_reason := "Contract deployment is not permitted for this credential" if {    input.method == "eth_sendTransaction"    not input.params[0].to}
```

The `deny_reason` is propagated into the JSON-RPC error message body, so the calling application can present a useful message to its end user.

## Testing a policy[​](./index.md#testing-a-policy "Direct link to Testing a policy")

Validate a policy against representative inputs using the Access Manager dry-run endpoint before applying it in production:

```
POST /api/v1/service-access/{serviceId}/policies/evaluate
```

The body carries the Rego source and a sample `input` object. The response reports what `allow` resolved to and any `deny_reason`. The platform UI uses the same endpoint for the "Evaluate" button in the policy editor.
