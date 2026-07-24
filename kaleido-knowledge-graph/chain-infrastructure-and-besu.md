[Home](README.md) / Chain infrastructure and Besu

# Chain infrastructure and Besu

Kaleido Chain Infrastructure groups blockchain or IPFS connectivity with network configurations, nodes, gateways, and indexers. Its EVM path can create and operate private Besu networks, expose resilient RPC through EVM gateways, and index chain history. It can also feed middleware from customer-supplied RPC endpoints. These are different ownership and trust models, especially when someone says “manage our own Besu.” [Chain Infrastructure overview](sources/pages/platform/chain-infrastructure/overview/index.md)

## Capability map

| Capability | Platform resource | Role |
| --- | --- | --- |
| Private EVM node | Besu node service | Runs Kaleido's build of open-source Hyperledger Besu; one service maps to one runtime. |
| Canton participation | Canton node service | Connects to Canton networks and synchronizers. |
| Decentralized file storage | IPFS node service | Runs public or private IPFS connectivity. |
| Network identity and bootstrap | Network configuration | Carries chain/network ID, genesis, fork configuration, and grouping of nodes. |
| RPC routing and policy | EVM gateway | Load-balances JSON-RPC/WebSocket/GraphQL across platform Besu nodes; a BAF deployment can enforce per-credential policy. |
| Historical query and explorer | Block indexer | Indexes blocks, transactions, events, and addresses and provides API/UI query surfaces. |

Sources: [services](sources/pages/platform/kaleido-platform/key-concepts/services/index.md), [network configurations](sources/pages/platform/chain-infrastructure/nodenetworks/creating-networks-of-nodes/index.md), [EVM gateway](sources/pages/platform/chain-infrastructure/evmgateways/overview/index.md), and [block indexer](sources/pages/platform/chain-infrastructure/blockindexers/running-block-indexers/index.md).

[![Official Kaleido chain-infrastructure architecture](sources/assets/docs.kaleido.io/platform/assets/images/chain_infra-4186f8091357bb98ab90987b0854e28c.jpg)](sources/assets/docs.kaleido.io/platform/assets/images/chain_infra-4186f8091357bb98ab90987b0854e28c.jpg)

*Official chain-infrastructure view connecting enterprise applications, contract/event/data APIs, EVM gateway, Besu, IPFS, and indexing. [Source page](sources/pages/platform/chain-infrastructure/overview/index.md).*

## Three meanings of “manage my own Besu”

| Topology | Who runs the node process? | How Kaleido sees it | What it is **not** |
| --- | --- | --- | --- |
| **1. Platform-managed Besu service** | The Besu process runs as a Kaleido platform service/runtime, either on Kaleido-hosted infrastructure or a customer-operated Kaleido Software installation. | The platform controls required paths, networking, APIs, lifecycle, best-practice defaults, and rolling changes while exposing supported custom options; the node is bound to a Besu network configuration. | It is not unrestricted access to every Besu CLI flag, and “platform-managed” does not by itself mean “Kaleido-hosted.” |
| **2. Externally operated Besu peer** | The customer or another network member runs Besu outside the Kaleido platform instance. | The external peer is registered in a network configuration and must use a compatible Besu version and compatible chain configuration. | Registration does not make Kaleido the runtime operator or supply the external node's backups, monitoring, or upgrades. |
| **3. External JSON-RPC backend** | An external provider or customer runs one or more nodes behind an RPC URL. | A FireFly v2 connector can use the URL as its blockchain backend; a block indexer can use an addressable HTTP(S) JSON-RPC URL. | An RPC endpoint is not automatically a peer in Kaleido's network configuration and does not give Kaleido validator, P2P, genesis, or consensus control. |

Sources: [running Besu nodes](sources/pages/platform/chain-infrastructure/besunodes/running-nodes/index.md), [network configurations](sources/pages/platform/chain-infrastructure/nodenetworks/creating-networks-of-nodes/index.md), [external RPC requirements](sources/pages/platform/web3-middleware/firefly-v2-connectors/external-rpc-requirements/index.md), and [block indexer](sources/pages/platform/chain-infrastructure/blockindexers/running-block-indexers/index.md).

```mermaid
flowchart TB
    subgraph Platform["Kaleido platform instance"]
      Net[Besu network configuration]
      Managed[Managed Besu node service]
      GW[EVM gateway]
      Idx[Block indexer]
      Con[EVM connector]
      Managed --> Net
      GW --> Managed
      Idx --> GW
      Con --> GW
    end
    Peer[Customer-operated Besu peer] -. P2P member with compatible genesis .-> Net
    RPC[Customer/provider JSON-RPC endpoint] --> Idx2[Block indexer]
    RPC --> Con2[EVM connector]
```

The dashed peer relationship and the RPC-client relationship must not be collapsed into one edge.

### Hosting and generation overlay

Topology 1 still has two infrastructure responsibility models:

| Besu service context | Logical lifecycle owner | Substrate/data owner |
|---|---|---|
| Current Kaleido-hosted Platform | Kaleido control plane manages the Besu Service/Runtime | Kaleido operates the hosted cluster/storage boundary described by current Platform docs |
| Customer-operated Kaleido Software | The Kaleido operator still reconciles the Besu Service/Runtime and node workload | Customer operates Kubernetes, CSI volumes/snapshots, zones, networking, backup/DR, and the Software upgrade |

In Software, node PVCs are normally availability-zone scoped. Production
resilience therefore comes from multiple consensus-replicated nodes across
failure domains, while recovery of a particular node uses volume snapshots or
resynchronization. See [Self-hosting and
operations](self-hosting-and-operations.md#high-availability-backup-and-disaster-recovery).

The earlier BaaS docs also offer Enterprise Ethereum nodes using Besu, Geth,
or Quorum under Organization/Consortium/Membership resources. Their
“borderless” or PrivateStack model connects customer/on-premise nodes to the
managed business network; it is not evidence that the current Platform
control plane is installed by that mechanism. See [Managed
BaaS](managed-baas.md).

Sources: [Software Chain Infrastructure
architecture](sources/pages/software/administration/architecture/index.md) ·
[Software backup model](sources/pages/software/administration/operations/hadr/backups/index.md) ·
[BaaS Besu](sources/pages/baas/kaleido-platform/protocol/ethereum/besu/index.md) ·
[BaaS borderless networks](sources/pages/baas/kaleido-platform/foundational-concepts/borderless/index.md)

## Network configuration and membership

A network configuration is the common configuration and grouping resource for nodes:

- It holds the chain/network ID, genesis configuration, and fork configuration.
- The platform can bootstrap chain ID and genesis, or accept an explicit genesis file.
- Platform Besu nodes attached to the same configuration receive the same genesis and discover peers.
- Separate network configurations isolate automatically managed membership, although the resource-model documentation cautions that separate configurations could still represent the same physical network.
- To extend a bootstrapped chain into another environment, download and reuse the generated genesis. Independently bootstrapping both configurations creates different chains.
- The chain ID cannot be changed after creation.

See [platform network concepts](sources/pages/platform/kaleido-platform/key-concepts/networks/index.md) and [creating networks of nodes](sources/pages/platform/chain-infrastructure/nodenetworks/creating-networks-of-nodes/index.md).

## Managed Besu node behavior

Kaleido Besu nodes use QBFT and receive several layers of configuration:

| Layer | Scope | Examples |
| --- | --- | --- |
| Genesis/network | Common chain rules | Chain ID, block period, consensus configuration, initial allocation, fork activation, contract-size limit. |
| Generic node service | Platform-supported node behavior | Signer role, sync mode, target gas limit, minimum gas price. |
| Kaleido defaults | Production-oriented defaults, overridable only where allowed | Sequenced transaction pool, equal treatment of local/remote transactions, higher RPC connection limits, `FOREST` storage, recent-block cache. |
| Per-node custom Besu arguments | Individual node tuning | Supported options such as transaction-pool retention and additional RPC APIs. |

The platform reserves settings needed to manage the node: data/config/genesis/static-node paths, bootnodes, host allowlist, core RPC/networking, GraphQL, discovery, metrics wiring, and unsupported privacy settings. Custom flags are accepted only in documented categories; a misspelled or removed flag can stop the node. [Running Besu nodes](sources/pages/platform/chain-infrastructure/besunodes/running-nodes/index.md)

[![Official Besu configuration layers](sources/assets/docs.kaleido.io/platform/assets/images/besu_config_diagram-3e816345af570e102150f664eb1348f4.png)](sources/assets/docs.kaleido.io/platform/assets/images/besu_config_diagram-3e816345af570e102150f664eb1348f4.png)

*Official Besu configuration diagram showing genesis inputs, signer/sync choices, Kaleido defaults, and supported custom settings. [Source page](sources/pages/platform/chain-infrastructure/besunodes/running-nodes/index.md).*

### Configuration changes

- Changing network genesis, generic node configuration, or a node's custom settings restarts the affected node automatically.
- Fork activation must be scheduled far enough ahead for all nodes to receive compatible configuration.
- Nodes using manually supplied genesis files must be updated consistently.
- Platform-managed arguments are adapted when Kaleido upgrades Besu; customer custom arguments are not.
- Inspect the `besu` container logs when an invalid or deprecated argument prevents startup.

## Consensus, availability, and RPC topology

A single Besu runtime requires high-performance local storage and is not an active-active multi-AZ database. Production resilience comes from several nodes plus gateways:

1. Run enough validator nodes to maintain QBFT consensus through the intended failure scenarios.
2. Run separate routable RPC nodes where validator isolation or query scale requires it.
3. Put an internal EVM gateway in the Besu stack for middleware and indexers.
4. Put a policy-enforcing gateway in a separate **Blockchain Application Firewall (BAF)** stack for external application RPC.

The internal gateway load-balances live nodes and uses sticky sessions for node-local operations. Fine-grained permissions must remain off on that internal gateway because in-cluster services do not present the external identity needed for Rego policy evaluation. A BAF gateway contains no Besu nodes; it discovers routable nodes on the same network and evaluates each external credential's policy. [EVM gateway](sources/pages/platform/chain-infrastructure/evmgateways/overview/index.md) · [BAF](sources/pages/platform/chain-infrastructure/evmgateways/baf/index.md) · [runtimes](sources/pages/platform/kaleido-platform/key-concepts/runtimes/index.md)

| Path | Caller | Policy model | Typical purpose |
| --- | --- | --- | --- |
| Internal gateway | FireFly, connectors, block indexer, other in-cluster services | No BAF fine-grained policy | Stable service-to-chain connectivity. |
| BAF gateway | External applications | Per-credential Rego policy | Restrict methods, target contracts, signer addresses, deployment, and event/log filters. |
| Direct node endpoint | Administrator or specialized client | Platform endpoint access | Node-specific diagnosis such as `eth_config`; avoid accidental validator exposure. |

## External RPC backend requirements

Supplying an RPC URL transfers several concerns to that provider:

- Authentication can be absent, basic, or custom headers. For the
  Kaleido-operated hosted Platform, the connector documentation says not to
  rely on IP allowlisting because static egress IPs are not guaranteed. In
  customer-operated Software, cluster egress and any stable NAT are the
  customer's networking responsibility; do not apply the hosted warning
  mechanically to that deployment model.
- An EVM endpoint must implement the connector's required methods for submission, confirmation, receipts, and event tracking.
- A provider that load-balances backend nodes must keep node-local filter calls sticky. Otherwise filter creation on one node and polling on another causes missing-filter failures.
- The connector timeline helps distinguish signing, submission, confirmation, and receipt retrieval problems, but RPC-provider mempool and method behavior remain external dependencies.
- A block-indexer URL must be reachable from the Kaleido platform instance.

See [external RPC requirements](sources/pages/platform/web3-middleware/firefly-v2-connectors/external-rpc-requirements/index.md) and [block indexers](sources/pages/platform/chain-infrastructure/blockindexers/running-block-indexers/index.md).

## Transactions and EVM compatibility

Besu network fork configuration determines which transaction and bytecode features are legal:

| Feature | Required fork/configuration |
| --- | --- |
| Legacy/Frontier transaction | Default supported path |
| EIP-1559 transaction | London |
| `PUSH0` / EIP-3855 bytecode | Shanghai |
| Larger deployed bytecode | Raise `contractSizeLimit`, up to the documented maximum |

Compiler output must target an EVM version supported by the chain. `INVALID_OPERATION` commonly signals newer opcodes submitted to an older fork; `CODE_TOO_LARGE` points to the genesis contract-size limit. Later forks are cumulative. [Submitting transactions and deploying contracts](sources/pages/platform/chain-infrastructure/besunodes/transactions/index.md)

## Hardforks and rolling upgrades

Kaleido documents in-place timestamp-based hardforks that preserve state, deployed contracts, and history:

1. Rehearse on a non-production chain and back up validator chaindata.
2. Retrieve the **existing** genesis.
3. Add the future fork timestamp while preserving `extraData`, allocation, gas limit, consensus, and all other existing fields.
4. Update the network in manual-init mode; the platform rolls the nodes.
5. Verify every node individually with `eth_config`, startup logs, and continued block production.

Do not ask Terraform to regenerate a bootstrapped genesis merely by changing its EIP block settings: the hardfork guide warns that doing so can lose initialization data such as the original validator set. Supply the complete updated genesis as a file set. [Applying hardforks](sources/pages/platform/chain-infrastructure/nodenetworks/applying-hardforks/index.md)

## Indexing and contract awareness

The block indexer subscribes to chain and FireFly events, then exposes blocks, transactions, events, and addresses through API and UI. It can bind to an EVM gateway, a Besu node, or an external RPC URL. When connected to Contract Manager, it synchronizes builds and ABIs:

- transaction calldata is decoded by call target and selector;
- event logs are decoded by emitter and `topic0`;
- proxy calls can use the implementation ABI;
- fallback matching uses known selectors or event signatures when an address-specific ABI is unavailable.

The indexer recognizes ERC-7936, ERC-1967 (including UUPS/transparent/beacon patterns), and ERC-1167 proxy forms. Historical implementation resolution can require archive state at the transaction's block height. [Block indexer](sources/pages/platform/chain-infrastructure/blockindexers/running-block-indexers/index.md) · [proxy contracts](sources/pages/platform/chain-infrastructure/blockindexers/proxy-contracts/index.md)

## Monitoring and operational boundaries

- Kaleido exposes runtime CPU, memory, status, logs, and storage metrics; Besu also has a service metrics endpoint. [Health and monitoring](sources/pages/platform/kaleido-platform/health-and-monitoring/index.md)
- Current hosted private-network documentation describes managed chain-data
  backups and rolling upgrades, while the hardfork guide explicitly requires
  a pre-change backup. Customer-operated Software separately documents PVC
  snapshots, deterministic PVC restore, database/key/Secret restoration, and
  operator regrowth. [Protocols](sources/pages/platform/chain-infrastructure/nodenetworks/protocols/index.md) ·
  [Software disaster recovery](sources/pages/software/administration/operations/hadr/disaster-recovery/index.md)
- Registering an external peer or RPC URL does not extend Kaleido monitoring, backup, patching, or SLA to the externally operated process.
- Self-hosted Kaleido software changes who operates the cluster, not the semantic distinction between a managed node service, an external peer, and an RPC backend.

## Related reading

- [Self-hosting and operations](self-hosting-and-operations.md)
- [Managed BaaS](managed-baas.md)
- [Smart contracts](smart-contracts.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Cross-chain](cross-chain.md)
- [Platform resource model](platform-resource-model.md)
