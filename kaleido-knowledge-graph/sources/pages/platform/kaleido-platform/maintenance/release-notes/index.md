---
title: "Kaleido Platform Releases"
source: https://docs.kaleido.io/platform/kaleido-platform/maintenance/release-notes
scraped_at: 2026-07-23T16:09:29.073Z
---

# Kaleido Platform Releases

List of Kaleido Platform releases for self-hosted environments (software releases) and Kaleido-hosted environments.

All releases of the Kaleido Platform use calendar version (calver) names. Not every release is made available as both a self-hosted and a Kaleido-hosted offering.

### Software releases[​](./index.md#software-releases "Direct link to Software releases")

All of the currently supported releases are available from the Kaleido JFrog artifactory repository to users who have the necessary entitlement. To receive a notification whenever a new version of the platform is released, follow the instructions [here](../software-release-notifications/index.md).

### Kaleido-hosted releases[​](./index.md#kaleido-hosted-releases "Direct link to Kaleido-hosted releases")

If you have a Kaleido-hosted environment, these releases will be applied to your environment automatically.

## List of platform releases[​](./index.md#list-of-platform-releases "Direct link to List of platform releases")

### Kaleido Platform Patch v26.7.0 (p14832)[​](./index.md#kaleido-platform-patch-v2670-p14832 "Direct link to Kaleido Platform Patch v26.7.0 (p14832)")

- Release date: July 2026
- Release type: Kaleido-hosted and Software release
- New:

- **Kaleido platform**
- Added a 180-day API key expiry option
- OIDC support for multiple audience claims in JWTs
- **Kaleido web3 middleware**
- EVM event decoding enhancements: on transaction completion events, and with a new API and action to decode a historical EVM transaction on-demand
- New HTTP Connector service, enhancing the platform integration toolkit by enabling direct HTTP API calla & Webhooks from the Workflow Engine (without requiring a low-code task)
- Labels now propagate across related middleware resources for easier filtering
- Workflow engine auto-labelling of transactions by workflows, supporting faster filtering of transactions associated with workflows, and better visibility of key transaction properties (like nonce)
- **Kaleido key management**
- Keystores can now be renamed
- New key manager operational metrics
- Internal KMS caching extended to public identifiers for faster key resolution
- **Kaleido chain infrastructure**
- Besu: v26.5.0
- Paladin: v1.0.0
- Canton: v0.6.9
- Stellar: Protocol 27
- Fixes:

- **Kaleido platform**
- Logged out page to prevent automatic login and redirect loops
- Enhanced JWKS caching and OIDC client connection pooling for faster, more reliable token grants and verification
- Corrected pagination metadata in keystore listing APIs
- Fixed identifier resolution for legacy single-key wallets
- Fixed categorized operation response schemas
- Improved OpenAPI specs for key manager and contract manager
- **Kaleido chain infrastructure**
- Node gateway WebSocket keep-alive improvements for long-lived connections and WARN-level logging
- **Operator**
- Corrected edge cases of chain infrastructure node rolling upgrades
- Supported environment versions:

- 26.7.0 (e6145) **new**
- 26.6.0 (e5541)
- 26.4.2 (e4534)

### Kaleido Platform Patch v26.6.0 (p13953)[​](./index.md#kaleido-platform-patch-v2660-p13953 "Direct link to Kaleido Platform Patch v26.6.0 (p13953)")

- Release date: June 2026
- Release type: Software patch release (delta on p13350)
- Fixes:
- **Kaleido web3 middleware**
- Fix for a situation where legacy transactions (EIP-155 or older) on pre-London forks with the latest generation connector in `legacy` transaction mode, receive a `wrong chainId` error, preventing the transaction from being submitted.
- Supported environment versions:
- 26.6.0 (e5541) **updated**
- 26.4.2 (e4534)
- 26.4.1 (e4163)
- 26.4.0 (e3731)
- 26.3.0 (e3518)

### Kaleido Platform v26.6.0 (p13350)[​](./index.md#kaleido-platform-v2660-p13350 "Direct link to Kaleido Platform v26.6.0 (p13350)")

- Release date: June 2026
- Release type: Kaleido-hosted and Software release
- New:
- **Kaleido platform:**
- Support for SCIM [System for Cross-domain Identity Management] enabled IDPs
- enables your identity provider (IdP) to automatically provision, update, and de-provision users and groups in an application - closing the identity lifecycle and authorization gaps between OIDC and SAML.
- **Kaleido key management**
- Remote module keystore list keys support
- Key manager keystores that use a remote signing module to connect to a remote HSM (e.g. Azure Cloud HSM) can now request the listing of signing keys available on the HSM.
- **Kaleido Chain Infrastructure**
- Blockchain Application Firewall - stacks
- Dedicated stack and evm gateway for your blockchain application application firewall.
- Target Besu Chain Infrastructure stacks of nodes, apply specific fine grained access policy whilst maintaining a separate gateway for internal traffic.
- Canton
- Canton node upgrade to version 0.6.5.
- Arc - support for running validators and nodes on the Arc public network in Kaleido platform
- Arc version 0.7.1.
- Blockchain indexer
- Support indexing events for contracts deployed with proxy pattern.
- **Kaleido Web3 Middleware**
- Canton connector
- enables applications to interact with Canton networks, including the Canton Network backed by the Global Synchronizer, through HTTP APIs with JSON payloads and event streams. Applications can use it to submit transactions, query ledger state, and stream contract events.
- Bitcoin connector
- Enhancments in support of btc indexing
- Kaleido platform hosted custom providers
- Run custom workflow engine handlers in the kaleido platform.
- Call custom handlers from your kaledio workflows.
- Enhancements to transaction filtering and labelling.
- Advanced tuning of retry on internal service bindings for firely, transaction manager, evm connector
- **Kaleido Custody:**
- Wallet manager - enhancements to api and multi-key (btc) support
- A single wallet can have many keys.
- Keys can have multiple identifiers.
- **Software**
- Support for Traefik / NGINX mode managed ingress
- Fixes:
- **Kaleido Chain Infrastructure**
- Besu Node *Critical fix*
- Do not regenerate Besu node key on PUT without nodekey credential reference
- It is advised that software users upgrade to pick up this fix
- **Kaleido platform:**
- Artifact Registry
- Fixes in support of multi arch docker artifacts.
- Propagate errors to end user cli.
- UI
- Performance enhancments to UI, more optimal API usage.
- Access Management
- API/UX will now prevent deletion of seed accounts.
- Automatic normalization of user emails - to prevent case mismtach errors.
- API Gateway
- Distinguish Context Cancelled / Client Disconnect as 499.
- **Kaleido key management**
- On updates, if an error is encountered processing one async request, don't let it fail / stop processing.
- Better tracking of when a request is retrieved.
- Deletion of a pending key will delete the async requests associated with it.
- Explicity control when a read was made on GET of single or list of async requests, by needing to pass in a setRetrieved query param set to true.
- Kaleido Keystore - Key handle format for the direct keystore to use UUID.
- **Kaleido Digital Assets**
- Perform background deletes in Asset Manager, including bulk query based deletes.
- **Software**
- Fix for Besu P2P when running with Istio service mesh in your software enviroment.
- Removals and changes:
- **Kaleido Chain Infrastructure**
- Besu Networks
- Default EVM fork will be `osaka` for new besu netorks.
- Earlier forks can still be optionally configured .
- Existng networks / nodes will not be impacted.
- Critical CVE fixes:
- [CVE-2026-42043](https://nvd.nist.gov/vuln/detail/CVE-2026-42043) ( CRITICAL / 10.0 ) axios: Axios: NO_PROXY bypass via crafted URL
- [CVE-2026-35579](https://nvd.nist.gov/vuln/detail/CVE-2026-35579) ( CRITICAL / 9.8 ) github.com/coredns/coredns: CoreDNS: Authentication bypass allows unauthorize...
- [CVE-2026-42010](https://nvd.nist.gov/vuln/detail/CVE-2026-42010) ( CRITICAL / 9.8 ) gnutls: gnutls: Authentication Bypass via NUL Character in Username
- [CVE-2026-41889](https://nvd.nist.gov/vuln/detail/CVE-2026-41889) ( CRITICAL / 9.8 ) github.com/jackc/pgx: golang: pgx: SQL injection via specific SQL query condi...
- [CVE-2026-42581](https://nvd.nist.gov/vuln/detail/CVE-2026-42581) ( CRITICAL / 9.8 ) netty: io.netty/netty-codec-http: Netty: HTTP Request Smuggling due to improp...
- [CVE-2026-33845](https://nvd.nist.gov/vuln/detail/CVE-2026-33845) ( CRITICAL / 9.1 ) gnutls: GnuTLS: Denial of Service via DTLS zero-length fragment
- [CVE-2026-42044](https://nvd.nist.gov/vuln/detail/CVE-2026-42044) ( CRITICAL / 9.1 ) axios: Axios: Invisible JSON Response Tampering via Prototype Pollution Gadget
- [CVE-2026-42264](https://nvd.nist.gov/vuln/detail/CVE-2026-42264) ( CRITICAL / 9.1 ) Axios is a promise based HTTP client for the browser and Node.js. From ...
- [CVE-2026-42579](https://nvd.nist.gov/vuln/detail/CVE-2026-42579) ( CRITICAL / 9.1 ) netty: Netty: High integrity impact due to improper DNS domain name constrain...
- [CVE-2026-42584](https://nvd.nist.gov/vuln/detail/CVE-2026-42584) ( CRITICAL / 9.1 ) netty: io.netty/netty-codec-http: Netty: Incorrect HTTP response parsing lead...
- Supported environment versions:
- 26.6.0 (e5076) **new**
- 26.4.2 (e4534)
- 26.4.1 (e4163)
- 26.4.0 (e3731)
- 26.3.0 (e3518)

### Kaleido Platform Patch v26.4.2 (p12626)[​](./index.md#kaleido-platform-patch-v2642-p12626 "Direct link to Kaleido Platform Patch v26.4.2 (p12626)")

- Release date: May 2026
- Release type: Software patch release (delta on p12452)
- Fixes:
- Resolves a bug where calling eth_estimateGas with a null `to:` address is rejected with the following error `{ "error": { "code": -32600, "message": "'to' must be a string" }, "id": 1, "jsonrpc": "2.0" }`
- Supported environment versions:
- unchanged

### Kaleido Platform Patch v26.4.2 (p12452)[​](./index.md#kaleido-platform-patch-v2642-p12452 "Direct link to Kaleido Platform Patch v26.4.2 (p12452)")

- Release date: May 2026
- Release type: Software patch release (delta on p12244)
- New:
- **Software**
- Operator Helm values support for controller
- podAnnotations
- podLabels
- podSecurityContext (including empty context for OpenShift)
- serviceAccount
- Bootstrap Seed Application
- Create a account-admin OAuth application in the seed account, enabling IaC automation (e.g. via the Terraform provider).
- The platform verifies the application's identity by validating JWTs against a configured issuer and JWKS endpoint.
- Use the cluster's built-in OIDC issuer so that a Kubernetes ServiceAccount token can authenticate to the platform directly.
- Supported environment versions:
- unchanged

### Kaleido Platform v26.4.2 (p12244)[​](./index.md#kaleido-platform-v2642-p12244 "Direct link to Kaleido Platform v26.4.2 (p12244)")

- Release date: April 2026
- Release type: Kaleido-hosted and Software release
- New:
- **Chain Infrastructure**
- Canton
- canton node upgrade to version 0.5.18
- **Kaleido web3 middleware**
- Bitcoin support available in workflow engine backed blockchain transactions: Legacy (P2PK, P2PKH, P2MS, P2SH), SegWit (P2WPKH, P2WSH), Taproot (P2TR) inc multisig, fee rate management, event streams (indexing) and fee management
- Transaction Manager lightweight blockchain tracking mode
- **Kaleido digital assets management**
- Add deterministic hashing via RFC-8785 to info of all data uploaded
- Fixes:
- **Chain Infrastructure**
- EVMGateway
- decodeRawTransactions option will now be correctly ignored unless fineGrainedPermissions is enabled.
- Removals and changes:
- **Kaleido key management**
- Migration of canton public identifier from type address_canton_fingerprint to canton_fingerprint
- Deprecation of public identifier types of raw_compressed and raw_uncompressed. Create no longer supported, existing public identifiers of these types can continue to be used to identify keys.
- Supported environment versions:
- 26.4.2 (e4290) **new**
- 26.4.1 (e4163)
- 26.4.0 (e3731)
- 26.3.0 (e3518)
- 26.2.1 (e2970)
- 26.2.0 (e2788)

### Kaleido Platform v26.4.1 (p12076)[​](./index.md#kaleido-platform-v2641-p12076 "Direct link to Kaleido Platform v26.4.1 (p12076)")

- Release date: April 2026
- Release type: Software release only
- Environments
- New:
- **Chain Infrastructure**
- Besu v26.2.0 upgrade
- Support for the Prague fork (set with `pragueTime` in the genesis file or EIP block config when creating a new chain in the Kaleido Platform)
- This fork introduces support for new EIP 7702 "Type 4" transactions
- Support for the Fusaka fork (set with `osakaTime` in the genesis file or EIP block config when creating a new chain in the Kaleido Platform)
- EVM performance enhancements for multiple EVM op-codes
- Fixes:
- **Chain Infrastructure:**
- Besu
- Fix to BFT block period transitions when running on Shanghai fork or later
- Fix for IBFT2 -> QBFT migration in certain scenarios
- Removals and changes:
- **Chain Infrastructure**
- Besu
- Removal of `--sync-mode=FAST` -- nodes configured with FAST sync must switch to FULL before upgrading. Valid sync modes are now: FULL, SNAP.
- Nodes attempting to start with `--sync-mode=FAST` will fail with an error
- Supported environment versions:
- 26.4.1 (e4163) **new**
- 26.4.0 (e3731)
- 26.3.0 (e3518)
- 26.2.1 (e2970)
- 26.2.0 (e2788)

### Kaleido Platform v26.4.0 (p11490)[​](./index.md#kaleido-platform-v2640-p11490 "Direct link to Kaleido Platform v26.4.0 (p11490)")

- Release date: April 2026
- Release type: Kaleido-hosted and software release
- New:
- **Kaleido platform**
- Hostname helper text is now service-type-aware
- Maximize option for code values rendered within a height constraint
- **Kaleido web3 middleware**
- FireFly V2 workflow engine
- Indexer and stream OpenMetrics for observability and alerting
- Evaluation loop improvements for error handling and reducer evaluation, including xxhash-based change detection
- Workflow version management UI: create, delete, and manage versions with schema-bound code editor type-ahead
- Workflow binding editing via UI modals
- Policy manager
- Fireblocks signing notes passthrough for opaque metadata in the signing flow
- Connector manager
- **Kaleido digital assets management**
- Balance change filters: expose Name field for filtering over protocol ID
- **Software**
- Database name selection in service creation UI with deployment properties section and prerequisite banners
- Fixes:
- **Kaleido web3 middleware**
- Provider proxy reconnect lifecycle to prevent race conditions and missed re-registrations
- Policy flow UI paper-cut fixes
- EVM connector: reduced verbose debug logging
- Fix for stream factory generation to preserve stream properties
- **Software:**
- Operator: runtime resource override (RRO) log level support
- Operator: UI toggle visibility tied to option enablement
- Operator: metrics endpoint exposure for connectors via ServiceMonitor
- CVE es: Go version update across all images, Docker 29 + Go 1.25 in operator, NPM audit fixes for DXE and token libraries (path-to-regexp, picomatch, class-validator)
- Service manager validation: error when database name provided for a service that does not use a database
- Supported environment versions:
- 26.4.0 (e3731) **new**
- 26.3.0 (e3518)
- 26.2.1 (e2970)
- 26.2.0 (e2788)

### Kaleido Platform v26.3.0 (p11219)[​](./index.md#kaleido-platform-v2630-p11219 "Direct link to Kaleido Platform v26.3.0 (p11219)")

- Release date: March 2026
- Release type: Kaleido-hosted and software pre-release
- New:
- **Kaleido web3 middleware**
- FireFly v2 workflow engine
- Streams and stream factories API is generally available
- Support external providers via [https://github.com/kaleido-io/kaleido-sdk-typescript](https://github.com/kaleido-io/kaleido-sdk-typescript)
- Exec pools are renamed to executors with complimentary REST API
- Executor management improvements, including runtime visibility, and DB efficiency
- Async operation output returned on `/wait` endpoints
- Built-in `txn.nsubmitted` and `txn.finalized` informational transaction events
- New `allInFlight` option added to workflows
- EVM connector enhancements including
- New `evmBlocks` event source to replace `newLatestBlockEvents`, with `evm.<chain_id>.block` topic
- New `evmTransactions` event source for robust, batch transactions event indexing
- Provides `logFilters` and `traceFilters` configurations for contract ABI event and native ETH indexint
- Tunable `pollTimeout`, `batchSize`, `batchTimeout` and `catchupPageSize` options for optimizing indexing on large chains and with highly frequent transactions
- Native ETH transfer capabilities paired with indexing
- New Kafka connector service providing OSS and Confluent Kafka compatibility, including:
- Built-in event processor for workflow engine streams
- Capable of producing to one or more remote Kafka topics within a configured Kafka cluster
- Provides event processor handlers per topic for routing different streams to different topics
- TLS security + SASL authentication supported
- Fine-grained configuration of batching, compression, and partitioning for advanced users
- Policy manager
- Full transaction provided as input for custom policy evaluation
- **Kaleido platform**
- CoreDNS v1.14.2
- Fixes:
- **Kaleido platform:**
- APIGW returns 504s and 503s to distinguish between timeouts and network errors, from 502 service errors
- Access manager internal auth token cache scoped with additional API key name validation
- DNS registrations delete fixes to ensure full runtime and environment cleanup
- **Software:**
- Operator retries error status every 30s
- Skip database creation when database management disabled for contract-manager
- Supported environment versions:
- 26.3.0 (e3518) **new**
- 26.2.1 (e2970)
- 26.2.0 (e2788)
- 25.12.0 (e2212)

### Kaleido Platform v26.2.1 (p10422)[​](./index.md#kaleido-platform-v2621-p10422 "Direct link to Kaleido Platform v26.2.1 (p10422)")

- Release date: February 2026
- Release type: Kaleido-hosted and software release
- New:
- **Kaleido key management**
- Added support for Canton key stores in the UX
- Key Manager API now returns public identifiers that were created as part of a key creation request
- Fixes:
- **Kaleido platform**
- Stack access fixed to permit read-only access to associated network configurations
- Account creation fixed to not leave account if it fails due to hostname conflict
- **Kaleido web3 middleware**
- UI fixes in support of multiple key-manager or contract-manager services in an environment
- Pagination fixed for workflow engine providers
- **Kaleido digital assets management**
- Added column in UI to show created-time for addresses
- Addressed UI issues with task engine incorrectly clearing fields when subsequent fields are populated
- Supported environment versions:
- 26.2.1 (e2970) **new**
- 26.2.0 (e2788)
- 25.12.0 (e2212)
- 25.11.0 (e1905)

### Kaleido Platform v26.2.0 (p10178)[​](./index.md#kaleido-platform-v2620-p10178 "Direct link to Kaleido Platform v26.2.0 (p10178)")

- Release date: February 2026
- Release type: Kaleido-hosted and software pre-release
- New:
- **Kaleido custody**
- Custom Rego policies supported by policy manager for automating workflow transaction approvals versus denials
- Removing WalletConnect in favor of EIP-6963 support for multi-wallet discovery and interactions during approval and off-chain signing flows
- **Kaleido platform**
- OpenMetrics endpoint for environments and services, allowing for remote Prometheus-like scraping
- Allow for disabling basic authentication on service hostnames, in favor of applications using bearer authentication only
- Storage size editable from the UI for stateful runtimes
- Upgrades CoreDNS to v1.14.1 (from v1.13.2)
- Upgrades NATS to v2.12.4 (from v2.12.3)
- **Kaleido key management**
- Introducing the Kaleido keystore, allowing for generation or import of key materials for direct 1:1 management of signing keys
- Fixes:
- **Kaleido platform**
- Removes npm from final image for Typescript migrations to minimize security exposure for running containers, excluding contract compiler
- Nameservers for network connectivity DNS registrations and resolutions are scheduled within configured deployment zones
- Improvements to service-manager's reconciliation of environments and resource relationships
- Various UI enhancements and bug fixes
- **Kaleido operator**
- Block indexer migrations work with mTLS enabled for Postgres connections
- Platform services can connect to NATS when Istio is enabled, allowing for multi-replica installations
- Allow for configuring the platform's two-part encryption `trigger` size, providing support for 2048 bit RSA keys in Azure KeyVault and other cloud provider encryption keys
- Increased resource limits for different sizes of platform services, FireFly, and transaction manager
- **Kaleido digital asset management**
- Fixes concurrent map write issues during parallel invocations
- Restores database index for events activity name, allowing for better database performance under higher invocation load
- **Kaleido key management**
- Google Cloud KMS keystore supports disabling list permissions for least privileged access, requiring individual keys to be resolved in order to be added to the keystore
- Supported environment versions:
- 26.2.0 (e2788) **new**
- 25.12.0 (e2212)
- 25.11.0 (e1905)

### Kaleido Platform v25.12.0 (p9325)[​](./index.md#kaleido-platform-v25120-p9325 "Direct link to Kaleido Platform v25.12.0 (p9325)")

- Release date: December 2025
- Release type: Kaleido-hosted
- New:
- **Kaleido custody:**
- Additional pre-built policy flows
- Enhancements to omnibus/hierarchical wallet management
- **Kaleido key management system:**
- Management interface for latched delivery cold wallet operational modes (IBM OSO)
- Enhanced integration for Fortanix HSM
- Enhanced support for management of cold signing flows
- **Kaleido chain infrastructure:**
- Upgrades to IPFS 0.38.2
- **Kaleido platform:**
- Account-level platform access policies
- Advanced RBAC policies (via Rego) additional to service and stack access policies
- Fine-grained access management of environments, logs, metrics, and other resources for users and applications
- Tasks in Asset Manager now support customer TLS config
- Logs API improvements
- `contains` and `notContains` parameters for filtering logs
- maximum fetch window for logs being downloaded has been extended to 3 days
- **Kaleido operator**
- Enhanced UX on `Instance` reconciliation, status conditions, and readiness for software users
- Optional validation webhook (admission controller) for `Instance` to ensure correct configurations during installation
- Fixes:
- **Kaleido operator:**
- Security enhancement, eliminating the need for any Linux capabilities for DNS nameservers
- Leverages headless services for node runtimes to avoid DNS resolution errors on clusters using KubeDNS
- Supported environment versions:
- 25.12.0 (e2212) **new**
- 25.11.0 (e1905)
- 25.10.0 (e1628)
- 25.8.0 (e1251)

### Kaleido Platform v25.11.0 (p8850)[​](./index.md#kaleido-platform-v25110-p8850 "Direct link to Kaleido Platform v25.11.0 (p8850)")

- Release date: November 2025
- Release type: Kaleido-hosted and software release
- New:
- Upgrades to Besu 25.8.0
- Upgrades to IPFS0.36.0
- Upgrades to CoreDNS 1.13.1 for DNS resolvers
- Upgrades to Ubuntu 24.04 LTS for base images
- Added support for Stellar Horizon and RPC endpoints
- Fixes:
- Enhancements to DNS registration and network connector reconciliation and deletion
- Fix to the existing delay on Paladin service reconciliation
- NATS and Besu now allow for mTLS to be disabled for software installations
- Security context configurations are supported for NATS
- Ethereum client regression in rpc methods including eth filters and logs
- Supported environment versions:
- 25.11.0 (e1905) **new**
- 25.10.0 (e1628)
- 25.8.0 (e1251)

### Kaleido Platform v25.10.0 (p8423)[​](./index.md#kaleido-platform-v25100-p8423 "Direct link to Kaleido Platform v25.10.0 (p8423)")

- Release date: October 2025
- Release type: Kaleido-hosted Release
- New:

- DNS registrations and multi-region peering capabilities for chain infrastructure stacks. Contact support for details and to enable in your account(s)
- Ability to disable multi-party publishing of FireFly APIs when created via the contract-manager service
- Dynamic library linking support during smart contract compilation for smart contracts requiring links to deployed libraries on-chain
- Fixes:

- Sign out button is now available when attempting to access unauthorized accounts, allowing for logging out and logging back in to change users as needed
- Supported environment versions:

- 25.10.0 (e1628) **new**
- 25.8.0 (e1251)
- Known Issues:

- For customers not using cert-manager to manage mTLS configurations, there is a known defect preventing Besu nodes from being able to start. This is a non-default configuration option. Affected customers are advised not to upgrade to this version, please contact support for more information.
- High and Critical CVE fixes:

- [CVE-2025-58754](https://nvd.nist.gov/vuln/detail/CVE-2025-58754) ( HIGH / 7.5 ) Axios is a promise based HTTP client for the browser and Node.js. When Axios prior to versions 0.30...
- [CVE-2025-59343](https://nvd.nist.gov/vuln/detail/CVE-2025-59343) ( HIGH / 8.7 ) tar-fs provides filesystem bindings for tar-stream. Versions prior to 3.1.1, 2.1.3, and 1.16.5 are vulnerable to symlink validation bypass...

### Kaleido Platform v25.8.0 (p8373)[​](./index.md#kaleido-platform-v2580-p8373 "Direct link to Kaleido Platform v25.8.0 (p8373)")

- Release date: October 2025
- Release type: Software Release
- New:
- This is a software release of the Kaleido-hosted v25.8.0 (see below)
- Fixes:
- Minor software-specific documentation updates
- Known Issues:
- For customers not using cert-manager to manage mTLS configurations, there is a known defect preventing Besu nodes from being able to start. This is a non-default configuration option. Affected customers are advised not to upgrade to this version, please contact support for more information.

### Kaleido Platform v25.8.0 (p7862)[​](./index.md#kaleido-platform-v2580-p7862 "Direct link to Kaleido Platform v25.8.0 (p7862)")

- Release date: August 2025
- Release type: Kaleido-hosted Release
- New:
- Key Manager V2 api available supported in new environment version 25.8.0
- Fixes:
- Various CVE es and bug fixes
- Supported environment versions:
- 25.6.0 (build 25.6.0-e687)
- 25.7.0 (build 25.7.0-e893)
- 25.8.0 (build 25.8.0-e1251)
- High and Critical CVE fixes:
- [CVE-2025-22868](https://nvd.nist.gov/vuln/detail/CVE-2025-22868) ( HIGH / 7.5 ) An attacker can pass a malicious malformed token which causes unexpected memory to be consumed durin...
- [CVE-2025-47907](https://nvd.nist.gov/vuln/detail/CVE-2025-47907) ( HIGH / 7.0 ) Cancelling a query (e.g. by cancelling the context passed to one of the query methods) during a call...
- [CVE-2025-47935](https://nvd.nist.gov/vuln/detail/CVE-2025-47935) ( HIGH / 7.5 ) Multer is a node.js middleware for handling `multipart/form-data`. Versions prior to 2.0.0 are vulne...
- [CVE-2025-47944](https://nvd.nist.gov/vuln/detail/CVE-2025-47944) ( HIGH / 7.5 ) Multer is a node.js middleware for handling `multipart/form-data`. A vulnerability that is present s...
- [CVE-2025-55163](https://nvd.nist.gov/vuln/detail/CVE-2025-55163) ( HIGH / 7.5 ) Netty is an asynchronous, event-driven network application framework. Prior to versions 4.1.124.Fina...
- [CVE-2025-7338](https://nvd.nist.gov/vuln/detail/CVE-2025-7338) ( HIGH / 7.5 ) Multer is a node.js middleware for handling `multipart/form-data`. A vulnerability that is present s...
- [CVE-2025-9288](https://nvd.nist.gov/vuln/detail/CVE-2025-9288) ( CRITICAL / 9.1 ) Improper Input Validation vulnerability in sha.js allows Input Data Manipulation.This issue affects ...

### Kaleido Platform v25.7.0 (p7224)[​](./index.md#kaleido-platform-v2570-p7224 "Direct link to Kaleido Platform v25.7.0 (p7224)")

- Release date: July 2025
- Release type: Kaleido-hosted Release
- New:
- Per-runtime rate limiting is now enabled across the platform
- Fixes:
- High and Critical CVE fixes:
- [CVE-2025-53547](https://nvd.nist.gov/vuln/detail/CVE-2025-53547) ( HIGH / 8.6 )Helm is a package manager for Charts for Kubernetes. Prior to 3.18.4, a specially crafted Chart.yaml...
- Supported environment versions:
- 25.6.0 (build 25.6.0-e687)
- 25.7.0 (build 25.7.0-e893)

### Kaleido Platform v25.6.0 (p6929)[​](./index.md#kaleido-platform-v2560-p6929 "Direct link to Kaleido Platform v25.6.0 (p6929)")

- Release date: June 2025
- Release type: Software Release
- Migrations required: software users must see Upgrading > Migrations of the included software installation for details.
- New:
- Environments are now versioned separately and upgradeable, allowing for finer grained user control over upgrade windows and available features
- Enhancements to rotation of encryption keys, for encrypted configuration data in the platform protected by CloudHSM-backed KMS features (cloud credentials, node keys, HD wallet seeds)
- Public OIDC client support for authenticating to IDPs via PKCE and S256 code challenge method
- Besu v25.4.0
- Besu metrics for identifying validators vs non-validator nodes
- Fixes:
- High and Critical CVE fixes:
- [CVE-2025-22874](https://nvd.nist.gov/vuln/detail/CVE-2025-22874) ( HIGH / 7.5 ) Calling Verify with a VerifyOptions.KeyUsages that contains ExtKeyUsageAny unintentionally disabledp...
- [CVE-2025-49140](https://nvd.nist.gov/vuln/detail/CVE-2025-49140) ( HIGH / 7.5 ) Pion Interceptor is a framework for building RTP/RTCP communication software. Versions v0.1.36 throu...
- IDPs authenticate via ID tokens exclusively, cross-referencing with the user info endpoint and inspected access token JWTs where applicable. Allowing for proper integration with a variety of OIDC providers. See docs for tested providers and their capabilities.
- Identity validation policies for accounts include a richer login context object containing information from ID token claims, user info, and (conditionally) access token JWT claims.

### Kaleido Platform v25.5.1[​](./index.md#kaleido-platform-v2551 "Direct link to Kaleido Platform v25.5.1")

- Release date: May 2025
- Release type: Software Release
- New:
- Based on the Kaleido-hosted v25.5.0 package, containing all of the features and fixes described below
- Fixes:
- Single Asset Manager fix for a bug that could cause some Asset Manager services to report 'pending' erroneously

### Kaleido Platform v25.5.0[​](./index.md#kaleido-platform-v2550 "Direct link to Kaleido Platform v25.5.0")

- Release date: May 2025
- Release type: Kaleido-hosted release
- New:
- Environments are now versioned separately and upgradeable, allowing for finer grained user control over upgrade windows and available features
- Added support for environment version 25.5.0
- External mTLS support for service hostnames via account-registered CAs
- IdP integration tested with Okta and Azure Entra ID
- Fixes:
- High and Critical CVE fixes:
- [CVE-2023-42319](https://nvd.nist.gov/vuln/detail/CVE-2023-42319) ( HIGH / 7.5 ) Geth (aka go-ethereum) through 1.13.4, when --http --graphql is used, allows remote attackers to cau...
- [CVE-2023-44487](https://nvd.nist.gov/vuln/detail/CVE-2023-44487) ( HIGH / 7.5 ) The HTTP/2 protocol allows a denial of service (server resource consumption) because request cancell...
- [CVE-2024-32972](https://nvd.nist.gov/vuln/detail/CVE-2024-32972) ( HIGH / 7.5 ) go-ethereum (geth) is a golang execution layer implementation of the Ethereum protocol. Prior to 1.1...
- [CVE-2025-22869](https://nvd.nist.gov/vuln/detail/CVE-2025-22869) ( HIGH / 7.5 ) SSH servers which implement file transfer protocols are vulnerable to a denial of service attack fro...
- [CVE-2025-30153](https://nvd.nist.gov/vuln/detail/CVE-2025-30153) ( HIGH / 7.5 ) kin-openapi is a Go project for handling OpenAPI files. Prior to 0.131.0, when validating a request ...
- [CVE-2025-30215](https://nvd.nist.gov/vuln/detail/CVE-2025-30215) ( CRITICAL / 9.6 ) NATS-Server is a High-Performance server for NATS.io, the cloud and edge native messaging system. In...
- Manual initialized networks are editable via the API and properly parse custom block periods for Besu genesis files
- Security improvements to Asset Manager tasks
- Node runtimes only detect source public IP addresses for peering when enabled via network connectors
- Various minor bug fixes
- Supported environment versions:
- 25.5.0 (build 25.5.0-e473)

### Kaleido Platform v25.4.0[​](./index.md#kaleido-platform-v2540 "Direct link to Kaleido Platform v25.4.0")

- Release date: April 2025
- Release type: Kaleido-hosted release
- New:
- Redis configuration removed in this release
- Enable SNAP as a sync option for Besu nodes
- Fixes:
- High and Critical CVE fixes:
- [CVE-2024-12905](https://nvd.nist.gov/vuln/detail/CVE-2024-12905) ( HIGH / 7.5 ) An Improper Link Resolution Before File Access ("Link Following") and Improper Limitation of a Pathn...
- [CVE-2024-55549](https://nvd.nist.gov/vuln/detail/CVE-2024-55549) ( HIGH / 7.8 ) xsltGetInheritedNsList in libxslt before 1.1.43 has a use-after-free issue related to exclusion of r...
- [CVE-2024-8176](https://nvd.nist.gov/vuln/detail/CVE-2024-8176) ( HIGH / 7.5 ) A stack overflow vulnerability exists in the libexpat library due to the way it handles recursive en...
- [CVE-2025-22228](https://nvd.nist.gov/vuln/detail/CVE-2025-22228) ( HIGH / 7.4 ) BCryptPasswordEncoder.matches(CharSequence,String) will incorrectly return true for passwords larger...
- [CVE-2025-24855](https://nvd.nist.gov/vuln/detail/CVE-2025-24855) ( HIGH / 7.8 ) numbers.c in libxslt before 1.1.43 has a use-after-free because, in nested XPath evaluations, an XPa...
- [CVE-2025-29786](https://nvd.nist.gov/vuln/detail/CVE-2025-29786) ( HIGH / 7.5 ) Expr is an expression language and expression evaluation for Go. Prior to version 1.17.0, if the Exp...
- [CVE-2025-30204](https://nvd.nist.gov/vuln/detail/CVE-2025-30204) ( HIGH / 7.5 ) golang-jwt is a Go implementation of JSON Web Tokens. Starting in version 3.2.0 and prior to version...
- [CVE-2025-32414](https://nvd.nist.gov/vuln/detail/CVE-2025-32414) ( HIGH / 7.5 ) In libxml2 before 2.13.8 and 2.14.x before 2.14.2, out-of-bounds memory access can occur in the Pyth...
- [CVE-2025-32415](https://nvd.nist.gov/vuln/detail/CVE-2025-32415) ( HIGH / 7.5 ) In libxml2 before 2.13.8 and 2.14.x before 2.14.2, xmlSchemaIDCFillNodeTables in xmlschemas.c has a ...
- Various minor bug fixes

### Kaleido Platform v25.3.1[​](./index.md#kaleido-platform-v2531 "Direct link to Kaleido Platform v25.3.1")

- Release date: 14th March 2025
- Release type: Kaleido-hosted release and software release
- New:
- Deprecation of Redis dependency for platform installation
- Removal of deprecated NFT manager
- Redis configuration is no longer used if provided and will be eventually removed in a future release
- Fixes:
- High and Critical CVE fixes:
- [CVE-2024-56171](https://nvd.nist.gov/vuln/detail/CVE-2024-56171) ( HIGH / 7.8 ) libxml2 before 2.12.10 and 2.13.x before 2.13.6 has a use-after-free in xmlSchemaIDCFillNodeTables...
- [CVE-2025-24928](https://nvd.nist.gov/vuln/detail/CVE-2025-24928) ( HIGH / 7.8 ) libxml2 before 2.12.10 and 2.13.x before 2.13.6 has a stack-based buffer overflow in xmlSnprintfElement...
- [CVE-2025-27113](https://nvd.nist.gov/vuln/detail/CVE-2025-27113) ( HIGH / 7.5 ) libxml2 before 2.12.10 and 2.13.x before 2.13.6 has a NULL pointer dereference in xmlPatMatch...
- [CVE-2025-27152](https://nvd.nist.gov/vuln/detail/CVE-2025-27152) ( HIGH / 7.7 ) axios is a promise based HTTP client for the browser and node.js. The issue occurs when passing ...
- Various minor bug fixes

### Kaleido Platform v25.3.0[​](./index.md#kaleido-platform-v2530 "Direct link to Kaleido Platform v25.3.0")

- Release date: 10th March 2025
- Release type: Kaleido-hosted release
- New:
- Ability to brand the native gas token on Block Indexers
- Fixes:
- High and Critical CVE fixes:
- None
- Ported upstream fixes and enhancements in Hyperledger FireFly related to private messaging retries and data exchange certificate monitoring
- Various UI/UX enhancements and fixes to the new stacks layout
- Various minor bug fixes

### Kaleido Platform v25.2.2[​](./index.md#kaleido-platform-v2522 "Direct link to Kaleido Platform v25.2.2")

- Release date: 21st February 2025
- Release type: Kaleido-hosted release and software release
- New:
- UI experience centered around Chain Infrastructure, Web3 Middleware and Digital Assets
- Manage whole stacks for Chain Infrastructure, Web3 Middleware and Digital Assets
- Account resources contain all account information, such as users and applications
- Environment resources contain all environment information such as network configurations, services and runtimes
- Level access control for stacks
- Runtime Metric charts added for CPU, Memory, and Storage Utilization
- Runtime Logs available inline in the UI
- Besu Upgrade to version 25.1.0
- Support for IBFT2 with Bonsai DB storage format
- Fix for new QBFT and IBFT2 validator nodes syncing with a large existing chain
- mTLS support for web sockets
- Metrics ending `_total` have been renamed to remove the `_total` suffix
- Lots more detail available in the enhanced platform documentation
- Fixes:
- High and Critical CVE fixes:
- [CVE-2025-24970](https://nvd.nist.gov/vuln/detail/CVE-2025-24970) ( HIGH / 7.5 ) Netty, an asynchronous, event-driven network application framework, has a vulnerability starting in ...
- [CVE-2025-25200](https://nvd.nist.gov/vuln/detail/CVE-2025-25200) ( CRITICAL / 9.2 ) Koa is expressive middleware for Node.js using ES2017 async functions. Prior to versions 0.21.2, 1.7...
- Various minor bug fixes

### Kaleido Platform v25.2.1[​](./index.md#kaleido-platform-v2521 "Direct link to Kaleido Platform v25.2.1")

- Release date: 13th February 2025
- Release type: Kaleido-hosted release and software release
- New:
- Support for Google Identity as a platform OIDC Client
- Fixes:
- Various CVE es and bug fixes

### Kaleido Platform v24.12.1[​](./index.md#kaleido-platform-v24121 "Direct link to Kaleido Platform v24.12.1")

- Release date: 26th December 2024
- Release type: Kaleido-hosted release and software release
- New:
- Enhanced service and runtime metrics
- Updated documentation for three products
- Fixes:
- Various CVE es
- Regression in EVM gateway sticky sessions
- Transaction manager efficiently fetches logs from existing filters
- FireFly dashboard enhancements
- Several other minor bug fixes

### Kaleido Platform v24.12.0[​](./index.md#kaleido-platform-v24120 "Direct link to Kaleido Platform v24.12.0")

- Release date: 19th December 2024
- Release type: Kaleido-hosted release
- Fixes:
- Various UI enhancements
- Update a number of libraries for better compatibility with later Kubernetes versions
- Various CVE es

### Kaleido Platform v24.11.1[​](./index.md#kaleido-platform-v24111 "Direct link to Kaleido Platform v24.11.1")

- Release date: 25th November 2024
- Release type: Kaleido-hosted release
- Fixes:
- Various UI enhancements
- Update a number of libraries for better compatibility with later Kubernetes versions
- Various CVE es

### Kaleido Platform v24.11.0[​](./index.md#kaleido-platform-v24110 "Direct link to Kaleido Platform v24.11.0")

- Release date: 12th November 2024
- Release type: Kaleido-hosted release and software release
- New:
- **Key management features:**
- Hierarchical folders in wallets for managing keys
- Remote signing capability with new remote module wallet type
- Enhanced key creation support with key constructors
- Firefly version 1.3.2
- Fixes:
- Platform UI bug fixes and improvements
- Network security and isolation enhancements
- Various CVE updates

### Kaleido Platform v24.10.0[​](./index.md#kaleido-platform-v24100 "Direct link to Kaleido Platform v24.10.0")

- Release date: 10th October 2024
- Release type: Kaleido-hosted release and software release
- New:
- Hyperledger Besu™️ v24.9.1
- Bonsai state storage for Hyperledger Besu™️
- New UI layout, styling, and nav
- Dynamic peering enhancements for Hyperledger Besu™️
- Auth0 support for IDPs
- Fixes:
- Improved logging for QBFT recovery progress after an outage
- Null pointer exceptions within FireFly during contract invocation
- WEB3 API methods enabled by default for all Hyperledger Besu™️ services
- Various bug fixes and CVE patches

### Kaleido Platform v24.9.0[​](./index.md#kaleido-platform-v2490 "Direct link to Kaleido Platform v24.9.0")

- Release date: 16th September 2024
- Release type: Kaleido-hosted release and software release
- New:
- Enhancements for creating Besu Network with external genesis and node keys
- UI enhancements to view Service and Runtime status
- Fixes:
- Bug fixes in the experience for creating CloudHSM signers
- Platform UI bug fixes and improvements
- Various CVE Patch updates

### Kaleido Platform v24.8.1[​](./index.md#kaleido-platform-v2481 "Direct link to Kaleido Platform v24.8.1")

- Release date: 28th August 2024
- Release type: Kaleido-hosted release and software release
- New:
- Enhancements for creating a Besu Network with an external genesis file
- EVM Gateway performance and reliability improvements
- Fixes:
- Platform UI bug fixes and performance upgrades

### Kaleido Platform v24.8.0[​](./index.md#kaleido-platform-v2480 "Direct link to Kaleido Platform v24.8.0")

- Release date: 8th August 2024
- Release type: Kaleido-hosted release and software release
- New:
- FireFly v1.3.1
- Fixes:
- Various UI enhancements
- Various CVE patches
- EVM Gateway backend sync improvements

### Kaleido Platform v24.7.0[​](./index.md#kaleido-platform-v2470 "Direct link to Kaleido Platform v24.7.0")

- Release date: 25th July 2024
- Release type: Kaleido-hosted release
- New:
- UI dashboard enhancements to show connected peers for Besu nodes
- Option to enable block rewards on a private QBFT network configuration

### Kaleido Platform v24.6.3[​](./index.md#kaleido-platform-v2463 "Direct link to Kaleido Platform v24.6.3")

- Release date: 28th June 2024
- Release type: Kaleido-hosted release
- New:
- UI Dashboards for Hyperledger Besu™, IPFS, and private data manager
- OpenZeppelin 5 support for smart contracts with build optimization options
- Hyperledger Besu™ v24.5.2
- Provide your own node key for Hyperledger Besu™
- Fixes:
- Block indexer support ERC-1967 proxy contracts
- Various UI enhancements
- Various CVE patches

### Kaleido Platform v24.6.2[​](./index.md#kaleido-platform-v2462 "Direct link to Kaleido Platform v24.6.2")

- Release date: 14th June 2024
- Release type: Software release
- New:
- Support for EIP-712 typed structured data signing in Google Cloud Key Management wallet

### Kaleido Platform v24.6.1[​](./index.md#kaleido-platform-v2461 "Direct link to Kaleido Platform v24.6.1")

- Release date: 5th June 2024
- Release type: Software release
- New:
- Proxy configuration options for Contract Manager

### Kaleido Platform v24.6.0[​](./index.md#kaleido-platform-v2460 "Direct link to Kaleido Platform v24.6.0")

- Release date: 4th June 2024
- Release type: Kaleido-hosted release and Software release
- New:
- Adjustments to the asset manager data model to allow for more modular and efficient logic. Click here for full release notes.
- Enhancements to the asset manager UI
- Support for mTLS connections to PostgreSQL databases
- Fixes:
- Various minor bug fixes

### Kaleido Platform v24.5.3[​](./index.md#kaleido-platform-v2453 "Direct link to Kaleido Platform v24.5.3")

- Release date: 28th May 2024
- Release type: Kaleido-hosted release
- New:
- Enhancements for connecting to Fabric networks
- Detailed status updates for Services and Runtimes
- Environment field added to UI when viewing User Groups
- Block Indexer and Besu performance enhancements
- Fixes:
- Private Data Manager Swagger additions
- Prevent Hyperledger Firefly Service renaming
- Various UI Bug fixes

### Kaleido Platform v24.5.2[​](./index.md#kaleido-platform-v2452 "Direct link to Kaleido Platform v24.5.2")

- Release date: 22nd May 2024
- Release type: Software release
- New:
- Support for encryption using Google Cloud Key Management
- Enhancements for connecting to Fabric networks
- Fixes:
- Various documentation enhancements

### Kaleido Platform v24.5.1[​](./index.md#kaleido-platform-v2451 "Direct link to Kaleido Platform v24.5.1")

- Release date: 16th May 2024
- Release type: Kaleido-hosted release
- New:
- Blockchain application firewall (BAF): fine-grained control of authentication and authorization to blockchain via EVM gateway permissions
- Storage types support for customizing underlying runtime storage
- Fixes:
- Block indexer UI displays event origins and avoids duplicate information
- Private data manager shows correct OpenAPI endpoints based on type
- Reconciliation enhancements for faster and more reliable service orchestration
- Minor UI / UX improvements

### Kaleido Platform v24.5.0[​](./index.md#kaleido-platform-v2450 "Direct link to Kaleido Platform v24.5.0")

- Release date: 8th May 2024
- Release type: Software release
- New:
- Support for GCP Blob Storage for storing platform artifacts
- New GCP KMS wallet type
- New EVM Gateway customizable policies
- Fixes:
- Resolve issue with access management tables sometimes containing incorrect rows in the UI
- Fix last-use timestamp for API keys in the UI

### Kaleido Platform v24.4.3[​](./index.md#kaleido-platform-v2443 "Direct link to Kaleido Platform v24.4.3")

- Release date: 1st May 2024
- Release type: Software release
- New:
- N/A
- Fixes:
- Fixes to custom labelling of service runtime pods

### Kaleido Platform v24.4.2[​](./index.md#kaleido-platform-v2442 "Direct link to Kaleido Platform v24.4.2")

- Release date: 25th April 2024
- Release type: Software release
- New:
- TLS passthrough support on ingress to the cluster when installing on OpenShift
- Fixes:
- Update a number of libraries to address security CVEs

### Kaleido Platform v24.4.1[​](./index.md#kaleido-platform-v2441 "Direct link to Kaleido Platform v24.4.1")

- Release date: 19th April 2024
- Release type: Software release
- Fixes:
- Update a number of libraries to address security CVEs

### Kaleido Platform v24.4.0[​](./index.md#kaleido-platform-v2440 "Direct link to Kaleido Platform v24.4.0")

- Release date: 12th April 2024
- Release type: Software release
- New:
- Support for Custom CAs in Access Manager
- Fixes:
- Fix an issue with requests and limits set on the contract manager compiler pod

### Kaleido Platform v24.3.1[​](./index.md#kaleido-platform-v2431 "Direct link to Kaleido Platform v24.3.1")

- Release date: 3rd April, 2024
- Release type: Software release
- New:
- Proxy support for IPFS connections in Hyperledger FireFly services, contract compilations, and private messaging
- GCP™ GKE™ installation instructions
- **New features that require manually enabling in the platform:**
- Deployment zone support for defining UI / API options for stateful runtime Kubernetes node affinity
- Downloading logs from log-manager via the UI
- Variables and secrets support for tasks within Asset indexing
- Self-managed certificates UI option for private data manager when cert-manager integration is disabled
- Fixes:
- Adds exponential backoff retries to failed transaction submissions in transaction manager
- Ensures probes are querying microservices when mTLS is enabled
- Removes wildcard Kubernetes RBAC requirement for `assetplatform.kaleido.io` and `net.kaleido.io` custom resources
- Ensures `podLabels`, `tolerations`, `securityContext`, and `serviceAccount` are provided to all pods (and containers) managed by the platform, including job pods and the operator itself
- Fixes Azure™ encryption for large file secrets such as TLS certificates
- Fixes PostgreSQL URL encoding
- Adds CRD protections via `helm.sh/resource-policy`
- Adds requests and limits to contract compiler
- Various UI enhancements
- Various operator reconciliation enhancements

### Kaleido Platform v24.3.0[​](./index.md#kaleido-platform-v2430 "Direct link to Kaleido Platform v24.3.0")

- Release date: 9th March, 2024
- Release type: Software release
- New:
- Documentation provided for Red Hat® OpenShift® installations
- Option for self-managed x509 certificates for mTLS and private data manager
- Option for disabling cert-manager integration within the operator config
- Option for specifying cluster domain within an instance for service FQDNs
- **New features that require manually enabling in the platform:**
- Optional log manager service to provide API and UI access to logs from various backend aggregation technologies
- Option to specify anti-affinity rules for Hyperledger Besu™ nodes in the same network

### Kaleido Platform v24.2.4[​](./index.md#kaleido-platform-v2424 "Direct link to Kaleido Platform v24.2.4")

- Release date: 29th February, 2024
- Release type: Software release
- New:
- Hyperledger Besu™ version upgraded from Besu 23.4.2 to Besu 24.3.0
- Runtimes used to host Kaleido services now visible in the platform UI, and able to be resized based on requirements.
- Ability to start and stop environments to reduce resource usage when services are not in use
- **Miscellaneous changes:**
- The platform instance CR now specifies a custom `fsGroup` for mounted volumes to be owned by
- **Upgrade notes:**
- If you are running a version of the Kaleido Platform earlier than v24.2.4 and followed the non-advanced installation guide, you will be using an instance CR specification that does not include the podSecurityContext setting. This will prevent some services, including Besu node services, from starting once the upgrade has taken place. Before doing the upgrade, you must apply the new instance CR included in this version of the documentation (see Creating Platform Instances section of the documentation for more details), or manually add the podSecurityContext section with fsGroup: 1001 to your existing instance CR. This applies to all cloud service providers. Due to limitations with KinD clusters, the podSecurityContext section is not honored correctly for existing PVCs. For development environments using KinD you must create new Besu node services in your existing Besu network.

### Kaleido Platform v24.2.3[​](./index.md#kaleido-platform-v2423 "Direct link to Kaleido Platform v24.2.3")

- Release date: 15th February, 2024
- Release type: Software release
- New:
- UI enhancements to provide Identity Provider management for accounts and for editing Asset Manager services

### Kaleido Platform v24.2.2[​](./index.md#kaleido-platform-v2422 "Direct link to Kaleido Platform v24.2.2")

- Release date: 6th February, 2024
- Release type: Software release
- Fixes:
- Fixes for platform certificate and key management features

### Kaleido Platform v24.2.1[​](./index.md#kaleido-platform-v2421 "Direct link to Kaleido Platform v24.2.1")

- Release date: 2nd February, 2024
- Release type: Software release
- New:
- Improvements to the platform's integration with Fireblocks wallets

### Kaleido Platform v24.1.0[​](./index.md#kaleido-platform-v2410 "Direct link to Kaleido Platform v24.1.0")

- Release date: 26th January, 2024
- Release type: Software release
- New:
- Various enhancements to the Asset Manager service

### Kaleido Platform v23.12.0[​](./index.md#kaleido-platform-v23120 "Direct link to Kaleido Platform v23.12.0")

- Release date: 21st December, 2023
- Release type: Software release
- New:
- Hyperledger Besu™ nodes now default to best-practice recommended settings for stable & performant permission chains

### Kaleido Platform v23.11.3[​](./index.md#kaleido-platform-v23113 "Direct link to Kaleido Platform v23.11.3")

- Release date: 24th November, 2023
- Release type: Software release
- New:
- Hyperledger Besu™ networks use a default chain ID if no chain ID is provided
- IPFS nodes use a default swarm ID if no swarm ID is provided

### Kaleido Platform v23.11.2[​](./index.md#kaleido-platform-v23112 "Direct link to Kaleido Platform v23.11.2")

- Release date: 20th November, 2023
- Release type: Software release
- New:
- New Asset Manager service available in the platform provides asset modelling and indexing capabilities with task automation

### Kaleido Platform v23.11.1[​](./index.md#kaleido-platform-v23111 "Direct link to Kaleido Platform v23.11.1")

- Release date: 9th November, 2023
- Release type: Software release
- New:
- PostgreSQL TLS enabled by default
- New environments feature in the platform provides separation between different groups of platform services
- Support for IPFS networks and nodes

### Kaleido Platform v23.10.3[​](./index.md#kaleido-platform-v23103 "Direct link to Kaleido Platform v23.10.3")

- Release date: 25th October, 2023
- Release type: Software release
- New:
- Enhancements to the UI console for access control management and managing services
- New documentation section provides detailed explanation of the platform's architecture and resource model
- **Bug fixes:**
- EVM gateway JSON/RPC endpoints can be accessed with a non-admin API key
- Block indexer service support for contract indexing
- Kubernetes RBAC to allow non-cluster-admin roles to install the platform operator and create an instance of the platform

### Kaleido Platform v23.10.2[​](./index.md#kaleido-platform-v23102 "Direct link to Kaleido Platform v23.10.2")

- Release date: 19th October, 2023
- Release type: Software release
- Fixes:
- Various bug fixes

### Kaleido Platform v23.10.1[​](./index.md#kaleido-platform-v23101 "Direct link to Kaleido Platform v23.10.1")

- Release date: 18th October, 2023
- Release type: Software release
- Fixes:
- Various bug fixes

### Kaleido Platform v23.10.0[​](./index.md#kaleido-platform-v23100 "Direct link to Kaleido Platform v23.10.0")

- Release date: 13th October, 2023
- Release type: Software release
- New:
- Initial release of the platform
