# CCIP vs. LayerZero vs. Hyperledger Cacti

These tools overlap at the phrase “cross-chain,” but they expose different
trust, operational, and recovery boundaries. None makes two ledgers one atomic
transaction, and technical delivery is not legal finality.

| Dimension | Chainlink CCIP | LayerZero | Hyperledger Cacti |
|---|---|---|---|
| Core model | Supported lanes use Routers, OnRamps/OffRamps, committing and executing DONs, token pools, and RMN | Applications choose Endpoint pathways, DVNs, Executors, and OApp/OFT configuration | Participants operate ledger connectors, business logic, and coordination such as HTLC workflows |
| Trust/configuration | Chainlink-managed oracle and risk-management infrastructure on a supported lane | Application-selected verification and execution set; security depends on effective pathway configuration | Participant and consortium governance, connector/operator security, and the finality of each attached ledger |
| Fees | Dynamically quoted CCIP fee, paid in LINK or supported alternatives, plus source transaction gas | Endpoint quote plus source gas; cost varies with configured DVNs, Executor, destination gas, and options | Ledger-local fees plus infrastructure/operator cost; no single universal relay quote |
| Finality boundary | Source finality policy, commit, RMN checks, then destination execution | Configured confirmations and DVN verification, then Executor delivery | Each ledger finalizes independently; the application must handle timeouts, compensation, and uncertain participants |
| Developer experience | Strong managed DX when the chain lane and token pool are supported; message ID has a purpose-built explorer | Flexible OApp/OFT primitives and pathway choices, with more configuration ownership | Broad ledger interoperability and explicit enterprise workflow control, with more infrastructure to run |
| Best fit | Managed message-plus-token transfers on supported public chains | Custom messaging/token applications that need configurable verification and execution | Permissioned or heterogeneous enterprise-ledger experiments where operators and recovery are part of the design |

For this demo, CCIP was the best fit because Sepolia-to-Base Sepolia had a
supported v1.6 lane and a CCIP-BnM token pool. The result is inspectable through
one message ID, a source receipt, and a destination receipt. The earlier
Sepolia-to-OP Sepolia v1.5 testnet migration issue also shows the tradeoff:
applications depend on the health and version compatibility of the managed
lane.

LayerZero is preferable when the application needs to select and evolve its
verification/execution components or use OApp/OFT-specific behavior. That
flexibility also makes configuration readback, ownership, recovery, and
effective DVN/Executor choices application responsibilities.

Cacti is preferable when the experiment centers on participant-controlled
ledgers and explicit atomic-swap or settlement coordination. Its operational
surface is larger, but it makes consortium roles, timeout behavior, and
compensation logic first-class rather than hiding them behind a managed public
lane.
