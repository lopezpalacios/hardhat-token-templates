[Home](README.md) / Key management

# Key management

Kaleido's **Key Manager** is a Web3 Middleware service that catalogs keys, integrates signing providers, resolves public identifiers, signs payloads, and enforces key-use policy. It is not the same thing as the Digital Assets **Wallet Manager/Custody** service: Wallet Manager models asset-holding identities, accounts, operations, transfers, and omnibus structures, and delegates signing through a key-backed wallet or other backend. [Key Manager introduction](sources/pages/platform/web3-middleware/key-management/introduction/index.md) · [Custody overview](sources/pages/platform/digital-assets/custody/overview/index.md) · [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md)

## Keep the layers separate

| Layer | Owns | Does not own |
| --- | --- | --- |
| Wallet Manager / Custody | Business-facing wallets, asset definitions, wallet+asset accounts, operations, requests, transfers, balance views, and omnibus virtual/deposit/pool structures. | It does not replace transaction orchestration, chain indexing, or the underlying key provider. |
| Key Manager | Keystore catalog, key/folder records, key URIs and handles, public identifiers, resolve/create/discover/sign APIs, key constructors, and key-use permissions. | It is not an asset ledger or business customer directory. |
| Keystore provider | The actual signing implementation and, depending on type, private material or access to it. | It does not automatically define Kaleido service access or business wallet semantics. |
| Connector/workflow | Builds the chain-specific signing payload and submits the signed transaction. | It should not need exportable private key bytes. |

> **Terminology trap:** older key-policy payloads called a keystore a `wallet`. Current documentation marks that field deprecated and uses `keystore`. Do not confuse that legacy name with the current Custody Wallet Manager. [Keystore permissions](sources/pages/platform/web3-middleware/key-management/permissions/index.md)

### Delivery and generation overlay

| Key-related system | Context | Responsibility |
|---|---|---|
| Current Key Manager v2 | Current Platform, hosted or Software | Uniform keystore/key/public-identifier and signing API used by connectors and other services |
| Instance field encryption | Customer-operated Software | Encrypts sensitive platform database fields through AWS KMS, Azure Key Vault, Google Cloud KMS, or local development key; not a blockchain signer |
| Managed Wallet / HD Wallet | Earlier BaaS | Member services exposing managed Ethereum accounts or deterministic BIP-32/39/44 derivation |
| CloudHSM Signer | Earlier BaaS | Managed JSON-RPC/REST signing and nonce path that calls keys held in customer AWS CloudHSM/KMS, Azure Key Vault, or HashiCorp Vault |
| Node wallet | Earlier BaaS and chain-client contexts | Keys colocated with a blockchain node; distinct from current Key Manager and Custody wallets |

The current Key Manager API reference marks the v1 wallet API deprecated and
uses the v2 keystore model with richer public identifiers. The BaaS wallet and
CloudHSM service names are earlier products, not deprecated API aliases inside
a current Key Manager.

Sources: [Key Manager API versions](sources/pages/platform/web3-middleware/key-management/api-reference/index.md) ·
[Software field encryption](sources/pages/software/administration/security/encryption/overview/index.md) ·
[BaaS Managed Wallet](sources/pages/baas/kaleido-services/wallet/introduction/index.md) ·
[BaaS HD Wallet](sources/pages/baas/kaleido-services/hdwallet/introduction/index.md) ·
[BaaS CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md)

```mermaid
flowchart LR
    App[Application] --> Custody[Wallet Manager / Custody]
    App --> Flow[Workflow or connector]
    Custody --> Flow
    Flow --> KM[Key Manager]
    KM --> KS[Keystore record]
    KS --> Provider[HSM / cloud KMS / Fireblocks / Vault / HD seed / Kaleido store / remote module]
    Provider -->|signature, not exported private key| KM
    KM --> Flow
    Flow --> Chain[Blockchain]
```

[![Official Key Manager architecture](sources/assets/docs.kaleido.io/platform/assets/images/keymanagerarchitecture-678fe48bb339f44f8198baeb2accdffd.png)](sources/assets/docs.kaleido.io/platform/assets/images/keymanagerarchitecture-678fe48bb339f44f8198baeb2accdffd.png)

*Official Key Manager architecture: resource and signing APIs route through configured keystores/providers to Kaleido-held or external signing systems. [Source page](sources/pages/platform/web3-middleware/key-management/architecture/index.md).*

## Key Manager resource model

| Resource | Meaning |
| --- | --- |
| Key Manager service | REST service and security boundary containing keystores and keys. |
| Keystore | A configured provider implementation. A key must belong to a keystore before it can sign. |
| Folder | Optional hierarchy used to group keys; its index is meaningful for derivation use cases. |
| Key | Kaleido's immutable-spec mapping to one signing key. It has an ID, optional name, index, metadata attributes, and provider-specific handle. |
| Key handle | Provider-understood identifier for the underlying key material. |
| Key URI | Hierarchical identifier such as `kld:///keystore/<store>/key/<folders>/<key>`, unique within a Key Manager. It can identify an existing key or a key to create during resolution. |
| Key spec | Cryptographic algorithm and parameters, such as `secp256k1`, NIST curves, or `ed25519`; availability depends on provider support. |
| Public identifier | Chain/ecosystem identifier derived from public material, such as Ethereum, Bitcoin, Ripple, or Solana addresses. |

Sources: [architecture](sources/pages/platform/web3-middleware/key-management/architecture/index.md), [cryptographic concepts](sources/pages/platform/web3-middleware/key-management/concepts/index.md), and [key creation](sources/pages/platform/web3-middleware/key-management/keycreation/index.md).

## Custody and signing-provider choices

Kaleido supports direct mapping, where each Key Manager key maps to one provider key, and derivation, where many keys derive from one root material. The archive's capability matrix is:

| Provider type | Mapping | Create through Key Manager | Signing | Discover existing |
| --- | --- | ---: | --- | ---: |
| AWS CloudHSM | Direct | No | Full | Yes |
| AWS KMS | Direct | No | Full | Yes |
| Azure Key Vault | Direct | No | Full | Yes |
| Fireblocks | Direct | Yes | Full | Yes |
| Google Cloud KMS | Direct | No | Full | Yes |
| HashiCorp Vault | Direct | Yes | Transaction only | Yes |
| HD wallet | Derivation | Yes | Full | No |
| Kaleido keystore | Direct | Yes | Full | No |
| Remote module | Direct or derivation, as implemented | Yes | Full | Yes, when implemented |

Canonical source: [Keystores and capability matrix](sources/pages/platform/web3-middleware/key-management/keystores/overview/index.md).

### External custody

For AWS CloudHSM, Azure Key Vault, Google Cloud KMS, and similar direct integrations, signing material remains in the external provider; Kaleido sends a payload and receives a signature. Cloud-provider identity, permissions, network/TLS configuration, supported curves, and auditing remain important. [AWS CloudHSM](sources/pages/platform/web3-middleware/key-management/keystores/awscloudhsm/index.md) · [Azure Key Vault](sources/pages/platform/web3-middleware/key-management/keystores/azurekeyvault/index.md) · [Google Cloud KMS](sources/pages/platform/web3-middleware/key-management/keystores/gcpkms/index.md)

Fireblocks uses vault accounts, API credentials, a transaction authorization policy, and polling settings for signing completion. Its creation operation has upsert behavior against an account name. [Fireblocks](sources/pages/platform/web3-middleware/key-management/keystores/fireblocks/index.md)

### Remote module

A remote module covers proprietary or inaccessible enterprise custody. A customer-controlled module implements at least `resolve` and `sign`, and can communicate by JSON-RPC over REST or by an outbound WebSocket connection when inbound network access is restricted. REST can use bearer authentication and mutual TLS. The module's implementation, hosting, access rules, availability, and underlying key store remain under customer control. [Remote module](sources/pages/platform/web3-middleware/key-management/keystores/remotemodule/index.md)

[![Official remote-signing architecture](sources/assets/docs.kaleido.io/platform/assets/images/remotesigningarchitecture-0d5350284903d2532db21db9a2aa1a03.png)](sources/assets/docs.kaleido.io/platform/assets/images/remotesigningarchitecture-0d5350284903d2532db21db9a2aa1a03.png)

*Official remote-module topology for REST/WebSocket delegation into customer-operated signing modules, HSMs, or enterprise key systems. [Source page](sources/pages/platform/web3-middleware/key-management/keystores/remotemodule/index.md).*

### Kaleido-held material

- **Kaleido keystore:** one separately stored private key per record in Kaleido's encrypted storage. It supports creation and JWE-wrapped import of PKCS#8, raw `secp256k1`, and Ethereum Keystore V3 formats. [Kaleido keystore](sources/pages/platform/web3-middleware/key-management/keystores/kaleido-keystore/index.md)
- **HD wallet:** one 12-word BIP-39 mnemonic roots a BIP-32/BIP-44 tree. Keys are mappings to deterministic derivation paths rather than independent stored material. [HD wallets](sources/pages/platform/web3-middleware/key-management/keystores/hdwallets/index.md)

The platform architecture page says hosted key material is AES-256 encrypted at rest, plaintext key material is not persisted, decrypted material is held in memory, filesystems are encrypted, and cloud-provider access is auditable. Those are architecture claims for the documented platform; they do not eliminate the need to validate the selected hosting and keystore-specific threat model. [Platform key-management safeguards](sources/pages/platform/kaleido-platform/architecture-reference/key-management/index.md)

## Key lifecycle

### Discover

Direct-mapping providers can enumerate existing provider keys and create missing Key Manager records and requested public identifiers. Discovery is additive: it does not delete records that disappeared upstream, does not run key constructors, and does not repair missing public identifiers on already-known keys. Provider ordering is deterministic. [Keystore discovery](sources/pages/platform/web3-middleware/key-management/keystores/overview/index.md)

### Create and resolve

- A key ID identifies a record that already exists.
- A key URI can name an existing record or describe one that should be created.
- `/api/v2/resolve` can resolve by identity and, when explicitly enabled, create a missing key and public identifiers.
- A **key constructor** is optional per-keystore Rego that runs before API/resolution creation. It can augment allowed fields or reject the request; it does not run for discovery.
- Constructors can derive provider attributes from the URI hierarchy and the caller's OAuth identity context—for example, computing a BIP-44 path.

See [key creation and constructors](sources/pages/platform/web3-middleware/key-management/keycreation/index.md) and [cryptographic concepts](sources/pages/platform/web3-middleware/key-management/concepts/index.md).

### Sign

The caller supplies a key identity and signing parameters. Key Manager resolves the key, enforces service and keystore permissions, dispatches to the provider, and returns the signature to the transaction flow. Provider support constrains algorithms, encodings, and payload types.

| Key/signature family | Input contract | Supported output format |
|---|---|---|
| ECDSA (`ecdsa_256`, `ecdsa_384`, `ecdsa_512`) | A digest of the algorithm's required bit length | `digest:rs`; for secp256k1, `digest:rsv` adds the 65th-byte parity value |
| Ed25519 (`eddsa_ed25519`) | The raw message, not a pre-hashed digest | `message:rs` |

Request and response payloads can use `base64` (the default) or `hex_0x`.
Kaleido remote signing modules only need to implement Base64 plus the
canonical `digest:rs` (ECDSA) and `message:rs` (Ed25519) contracts; Key Manager
performs supported format/encoding transformations. For Kaleido KMS
`digest:rsv`, `v` is `0` or `1` and `s` is enforced as canonical low-s.
Always query the selected keystore type because not every provider supports
every key specification or algorithm.

Fireblocks may poll for an externally authorized result; a remote WebSocket
module receives delegated requests over its subscription.
[Cryptographic signing concepts](sources/pages/platform/web3-middleware/key-management/concepts/index.md) ·
[signing JSON contract](sources/pages/platform/web3-middleware/key-management/json-payload-reference/index.md#sign-request-payload) ·
[Fireblocks](sources/pages/platform/web3-middleware/key-management/keystores/fireblocks/index.md) ·
[remote module](sources/pages/platform/web3-middleware/key-management/keystores/remotemodule/index.md)

### Import

The Kaleido keystore publishes a per-keystore encryption public key. A client wraps sensitive material as JWE (`ECDH-ES+A256KW` plus `A256GCM`) before import, so raw material is not transported as plaintext. Ethereum Keystore V3 remains encrypted in its own JSON and its password is JWE-wrapped. [Kaleido keystore import](sources/pages/platform/web3-middleware/key-management/keystores/kaleido-keystore/index.md)

## HD wallets, backup, and recovery

The HD mnemonic can recreate all private keys, but recovery has two layers:

1. **Cryptographic recovery:** preserve the 12-word mnemonic securely. The UI displays the recovery phrase only once.
2. **Application mapping recovery:** preserve the Key Manager database records, folder/key indexes, explicit `bip44_path` attributes, names, public identifiers, and the application-to-key convention.

The keystore documentation warns that, in derivation mode, losing mappings loses the navigation instructions even if the root material survives. If no path is supplied, a new HD key takes the next path after the most recently created key; a restored system must therefore not casually recreate records in a different order. [HD wallets](sources/pages/platform/web3-middleware/key-management/keystores/hdwallets/index.md) · [derivation mode](sources/pages/platform/web3-middleware/key-management/keystores/overview/index.md)

## Access-control graph

Two policy layers are complementary:

| Layer | Controls | Important limit |
| --- | --- | --- |
| Platform/service access | Which application or user can call which Key Manager HTTP routes. | This is the layer that restricts read/list APIs and general REST surface. |
| Keystore permission | Whether an application/user group can `resolve`, `sign`, `create`, or `delete` a particular key, using Rego and optional OAuth identity context. | It does not control reading/listing, and account administrators bypass it. |

Fine-grained keystore permissions are deny-by-default once enabled. Create the necessary allow policies **before** enabling them on an in-use service. Rename is treated as delete plus create. [Key access and usage](sources/pages/platform/web3-middleware/key-management/key-access-usage/index.md) · [keystore permissions](sources/pages/platform/web3-middleware/key-management/permissions/index.md)

A safe application pattern is:

1. Authenticate the end user through an OAuth application and map selected claims into identity context.
2. Grant the application only the Key Manager routes it requires.
3. Bind a keystore policy to that application and require key name/path/attributes to match identity context.
4. Use a key constructor to make creation deterministic and reject unauthorized structures.
5. Let connectors call signing through bindings instead of giving the browser direct broad access to Key Manager.

## Three different meanings of key rotation

### Self-hosted platform field-encryption rotation

Customer-operated Software stores sensitive values in per-service
`encrypted_secrets` tables with the ciphertext's encryption-key identity and
version. New writes use the configured primary key. An online,
restart-resilient `secret-manager` job can:

- move rows from a secondary provider/key to the primary; or
- re-encrypt rows with the latest provider key version where versioning is
  supported.

Both keys must remain decryptable until the job is verified and the rollback
window closes. Back up PostgreSQL plus local or externally managed key
material first. Installations crossing the v25.6 boundary must complete the
documented secrets-manager-v2 migration before using the current rotation
model.

Sources: [Software encryption
configuration](sources/pages/software/administration/configuration/encryption/index.md) ·
[field-level architecture](sources/pages/software/administration/security/encryption/field-level-architecture/index.md) ·
[Software migrations](sources/pages/software/administration/operations/migrations/index.md)

### Blockchain signing-identity rotation

The archive does not document a first-class workflow that automatically
rotates an application's blockchain signing identity while preserving
address-based ownership, balances, contract roles, nonce streams, policies,
and wallet bindings.

Therefore:

- do not treat platform encryption-key rotation as blockchain signing-key rotation;
- for an external KMS/HSM, distinguish rotating provider credentials or key versions from changing the blockchain public address;
- for a new signing address, plan the on-chain transfer of roles/assets, policy updates, Custody wallet/account mappings, connector nonce state, and an overlap/rollback period;
- retain the old key according to audit and recovery policy rather than assuming deletion is safe;
- validate provider-specific disable, revoke, version, and destruction behavior outside this corpus.

Rotating a cloud access credential, an HSM key version, a Key Manager record,
and the public blockchain address are four separate changes. Model and test
each explicitly.

## Wallet Manager connection

A Custody wallet can be:

- `kms`: bound to a Key Manager-integrated key and able to sign; or
- `readonly`: bound to identifiers for balance/history visibility without signing authority.

An account is the combination of a wallet and an asset at the appropriate identifier. Wallet requests are delegated to orchestration/connectors, and transfer/history views come from configured backends and indexes. Omnibus wallets add off-chain virtual accounts, deposit identifiers/addresses, and pools; cold/warm/staking/multi-chain pools describe asset management structures, not additional private-key primitives. [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md) · [omnibus wallets](sources/pages/platform/digital-assets/custody/omnibuswallets/index.md)

## Related reading

- [Digital assets and directory concepts](digital-assets-and-directory.md)
- [Applications and access](applications-and-access.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Smart contracts](smart-contracts.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Managed BaaS](managed-baas.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Terminology and evidence](terminology-and-evidence.md)
