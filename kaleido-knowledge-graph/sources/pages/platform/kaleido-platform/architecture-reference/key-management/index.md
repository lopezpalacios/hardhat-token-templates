---
title: "Key management"
source: https://docs.kaleido.io/platform/kaleido-platform/architecture-reference/key-management
scraped_at: 2026-07-23T15:54:09.978Z
---

# Key management

The Kaleido platform implements the following safeguards to ensure integrity and security of key materials, certificates, configuration specifications and levelDB blockchain data.

- For Kaleido hosted keystores, key materials generated upon keystore creation
- Never leave the container in which they manifest
- AES-256 encrypted at rest
- Plaform supports integration with cloud HSMs for transaction signing. Mandate is cloud provider support for the Ethereum curve - secp256k1
- Master encryption keys can be integrated with for additional encryption of file system and key materials
- No plaintext key material persistence in the platform; cipher text stored on filesystem and decrypted material held in memory only
- All API calls accessing a user-owned encryption key are logged by the cloud provider and fully auditable
- All file systems AES-256 encrypted at rest
- For data in transit - HTTPS/WSS/Kafka - TLS 1.2 negotiable encryption is implemented
- Client side calls targeting a node or service ingress are TLS secured with strongly generated 256 bit security credentials.
- Kaleido uses salt hash verification against supplied application API keys to authenticate any inbound calls to the platform; plaintext password is never persisted by Kaleido
- VPC Private Link can be configured to target a node's optional private ingress, keeping all traffic streams solely on AWS backbone
