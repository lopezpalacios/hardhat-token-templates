---
title: "Proxy contracts"
source: https://docs.kaleido.io/platform/chain-infrastructure/blockindexers/proxy-contracts
scraped_at: 2026-07-23T15:53:26.019Z
---

# Proxy contracts

A **proxy contract** sits at a stable on-chain address and delegates execution to a separate **implementation** (logic) contract using `delegatecall`, while keeping persistent **storage** on the proxy. This allows implementation to be upgraded without changing the contract address (and the storage) that applications already use.

The block indexer recognizes common proxy patterns so it can:

- classify contracts by proxy standard
- resolve the active implementation when decoding transactions
- fetch the latest proxy metadata from the chain

### How the block indexer uses proxy metadata[​](./index.md#how-the-block-indexer-uses-proxy-metadata "Direct link to How the block indexer uses proxy metadata")

#### Proxy standard detection when indexing a contract[​](./index.md#proxy-standard-detection-when-indexing-a-contract "Direct link to Proxy standard detection when indexing a contract")

When a contract is first seen (the deployment transaction or an invocation transaction of the contract), the indexer determines whether the bytecode and, where needed, on-chain state match a supported proxy standard.

Metadata from a synced [Contract Manager](../../../web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) build is reused when it already encodes proxy information. Otherwise, the indexer runs detection in a fixed order across supported standards until one matches or the contract is treated as a non-proxy.

The proxy standard stored on the contract is used by transaction indexing for efficient implementation resolution.

#### Implementation address resolution when indexing a transaction[​](./index.md#implementation-address-resolution-when-indexing-a-transaction "Direct link to Implementation address resolution when indexing a transaction")

For calls to an address classified as a proxy, the indexer resolves the implementation **at the transaction’s block height**. That resolution is stored per transaction so historic calls stay tied to the logic contract that was effective at that block. This process normally involves a live query to the chain state at the transaction's block height. Proxies with a fixed implementation (ERC-1167 - see Supported proxy standards below ) embed the implementation address and do not need the same dynamic lookups as upgradeable storage-based patterns. The implementation address of each transaction is persisted after successful resolution.

> Note: transaction proxy information will not be added if querying chain state is not possible. For example, non-archive nodes typically only support state queries for a limited, implementation-dependent window of recent blocks.

#### Live proxy metadata

**Live** proxy metadata (for example, default version and registered implementations for ERC-7936 proxy) can be fetched on demand for contracts following a proxy standard. The block indexer queries the chain head state to gather the metadata per request, and the fetched metadata is not persisted.

### Supported proxy standards[​](./index.md#supported-proxy-standards "Direct link to Supported proxy standards")

The table below summarizes how each supported standard is **detected** and how the **implementation address** is resolved when indexing transactions.

- Standards are listed in **evaluation order**. The indexer tries each standard in turn and stops at the first match if more than one pattern could apply.
- Within a standard, the **detection mechanisms** in the table are also evaluated **in order**. A standard is assigned only when **all** of its listed detection conditions succeed (any step that fails causes the indexer to move on to the next standard).

| Standard | Detection mechanisms | Implementation address resolution |
| --- | --- | --- |
| [**ERC-7936**](https://eips.ethereum.org/EIPS/eip-7936) (versioned proxy registry) | **ABI/Bytecode** analysis: functions defined in the standard are present. **eth_call** probing: `getDefaultVersion`, `getVersions`, `getImplementation`. | Via **eth_call**: `getDefaultVersion`, `getImplementation` |
| [**ERC-1967**](https://eips.ethereum.org/EIPS/eip-1967) (transparent / UUPS / beacon) | **Bytecode** analysis: storage slots defined in the standard are present. **Storage slots** check: logic contract address (`0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc`) or beacon contract address (`0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50`) slot. | Via **storage slot** for logic contract Via **storage slot** and **eth_call**: `implementation()` for beacon contract |
| [**ERC-1167**](https://eips.ethereum.org/EIPS/eip-1167) (minimal proxy / clone) | **Bytecode** analysis: matches defined minimal bytecode | - |
