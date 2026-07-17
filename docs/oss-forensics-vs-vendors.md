# OSS Forensics vs Vendors — @nutemmax

This compares the Sepolia OSS forensics demo in `scripts/oss-forensics-nutemmax.ts` with capabilities offered by Chainalysis and Elliptic.

## Demo Scope

- Ingests Sepolia ERC-20/ERC-721 `Transfer` logs plus native ETH transfers for the shared demo wallets in token-relevant blocks.
- Builds decoded fund-flow edges with tx hash, block, timestamp, asset, amount, sender, receiver, and action.
- Applies source-based local labels and deterministic clusters for known demo wallets, shared contracts, protocol contracts, unlabeled counterparties, and sanctions matches if present.
- Screens graph addresses against OFAC SDN Ethereum digital-currency identifiers by exact match, then annotates 1-2 hop graph exposure from any direct match.
- Emits an Ethereum-ETL-style normalized export for transactions, token transfers, nodes, labels, edges, and annotations.
- Produces raw JSON, a Markdown analyst report, a static SVG graph, and an interactive dashboard in `evidence/nutemmax/`.
- Supports browser refresh from Sepolia RPC for newly observed matching token transfers.

## Capability Matrix

| Capability | Nutemmax OSS demo | Chainalysis | Elliptic | Gap |
|---|---|---|---|---|
| Transaction ingestion | Yes, scoped Sepolia token logs and native ETH transfers in token-relevant blocks via `ethers`, plus Ethereum-ETL-style export | Real-time KYT ingestion and monitoring; Data Solutions for broader data workflows.<sup>1,2</sup> | Wallet/transaction screening and Data Fabric with large-scale blockchain data/API coverage.<sup>7,8</sup> | Scoped to repo demo wallets/tokens. |
| Fund-flow tracing | Yes, token-transfer graph plus scoped native ETH transfers for selected wallets/contracts | Reactor/investigations trace funds across chains, mixers, bridges, swaps, and smart contracts.<sup>3</sup> | Investigator visualizes fund flows across chains, bridges, assets, entities, clusters, addresses, and transactions.<sup>9</sup> | Future extensions: internal calls, swaps, bridges, and cross-chain flows. |
| Wallet/address screening | Partial: OFAC SDN exact-match screening for ETH addresses, plus 1-2 hop graph exposure from direct matches | Address Screening assesses wallet/liquidity-pool risk, exposure, counterparties, and monitoring.<sup>4</sup> | Lens / screening covers chain-agnostic wallet and transaction screening.<sup>7</sup> | Future extension: proprietary or external attribution labels. |
| Address/entity labels | Source-based local labels, deterministic clusters, and basic graph metrics | Chainalysis markets clustering heuristics and proprietary attribution data.<sup>1,4</sup> | Elliptic markets wallet ownership, labeled addresses, and entity categories.<sup>7,8</sup> | Demo has no proprietary attribution. |
| Sanctions / illicit typologies | Partial: OFAC SDN exact matches plus 1-2 hop exposure | KYT and Address Screening cover sanctioned entities and high-risk categories.<sup>1,4,5</sup> | Screening covers sanctions, darknet markets, ransomware, scams, bridges/DEX obfuscation, and other risk categories.<sup>7</sup> | Future extension: additional public typology data sources. |
| Risk scoring | Partial: OFAC direct/hop risk plus factual analyst notes such as mint source, burn sink, high-degree counterparty, and multi-asset counterparty | Address Screening includes customizable severity scores, direct/indirect exposure, and risk settings.<sup>4</sup> | Screening offers configurable risk scoring and thresholds across entity categories.<sup>7</sup> | Demo has no proprietary typology scoring. |
| Monitoring / alerts | Partial, manual dashboard refresh | KYT and Data Solutions provide real-time monitoring, alerts, dashboards, and custom alerting.<sup>1,2</sup> | Screening and ecosystem monitoring provide real-time alerts and monitoring.<sup>7,10</sup> | Demo is manual/in-browser. |
| Case workflow / audit trail | Evidence files | KYT includes alert management, collaboration, and case management.<sup>1</sup> | Lens has assignment, status tracking, audit history, and alert-to-Investigator workflow.<sup>6</sup> | Future extension: review queue and analyst workflow. |
| API / data integration | Partial, local script and RPC | KYT API, Data Solutions custom APIs, SQL/no-code, Jupyter, bulk exports.<sup>1,2</sup> | Data Fabric and screening APIs; Data Fabric lists API scale and plug-in intelligence.<sup>7,8</sup> | Future extension: hosted API or scheduled job. |
| Stablecoin/token ecosystem monitoring | Selected token logs | Data Solutions supports ecosystem analysis for stablecoins, DEXs, and lending protocols.<sup>2</sup> | Stablecoin Risk Management and Ecosystem Monitoring cover issuer/token activity and high-risk ecosystem alerts.<sup>10,11</sup> | Scoped to selected token contracts. |
| Cost | Open-source code plus RPC/developer time | Paid enterprise tooling | Paid enterprise tooling | OSS is cheaper but much less complete. |

## Use

Go for a credible free-tier demo of scoped transaction ingestion, fund-flow graphing, local labels, and analyst evidence.

Production AML, sanctions decisions, legal conclusions, and customer risk scoring require real attribution data, typology rules, sanctions feeds, audit controls, and human review workflow.

Scope notes: Ethereum-ETL support is export-only, native ETH tracing is limited to token-relevant blocks, and activity flags are graph facts rather than risk conclusions.

## Sources

1. Chainalysis, "KYT (Know-Your-Transaction)": https://www.chainalysis.com/product/kyt/
2. Chainalysis, "Data Solutions": https://www.chainalysis.com/product/ds/
3. Chainalysis, "Crypto Investigations": https://www.chainalysis.com/solution/crypto-investigations/
4. Chainalysis, "Address Screening": https://www.chainalysis.com/product/address-screening/
5. Chainalysis, "How Chainalysis Helps Compliance Teams Address Sanctions": https://www.chainalysis.com/blog/fincen-russia-sanctions-red-flags-chainalysis/
6. Elliptic, "Introducing the new Lens": https://www.elliptic.co/blog/introducing-the-new-lens-one-workflow-from-alert-to-decision
7. Elliptic, "Wallet & Transaction Screening for AML Compliance": https://www.elliptic.co/solutions/screening
8. Elliptic, "Data Fabric": https://www.elliptic.co/platform/data-fabric
9. Elliptic, "Cross-chain Crypto Investigations": https://www.elliptic.co/solutions/investigations
10. Elliptic, "Ecosystem Monitoring for Stablecoin and Token Issuers": https://www.elliptic.co/solutions/ecosystem-monitoring
11. Elliptic, "Stablecoin Risk Management and Analytics": https://www.elliptic.co/solutions/stablecoin-risk-management
