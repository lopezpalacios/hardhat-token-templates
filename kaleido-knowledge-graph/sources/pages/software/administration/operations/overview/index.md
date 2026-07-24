---
title: "Operations"
source: https://docs.kaleido.io/software/administration/operations/overview
scraped_at: 2026-07-24T12:51:50.076Z
---

# Operations

Manage the lifecycle of your Kaleido Platform installation including upgrades, backups, and uninstallation procedures.

---

## Operational procedures[​](./index.md#operational-procedures "Direct link to Operational procedures")

### High-availability and disaster-recovery (HADR)[​](./index.md#high-availability-and-disaster-recovery-hadr "Direct link to High-availability and disaster-recovery (HADR)")

Protect your platform data with high-availability and disaster-recovery (HADR) capabilities, including regular backups and recovery procedures.

[High-availability and disaster-recovery (HADR) →](../hadr/overview/index.md)

### Upgrade procedures[​](./index.md#upgrade-procedures "Direct link to Upgrade procedures")

Keep your Kaleido Platform up-to-date with the latest features and security patches.

[Upgrade guide →](../upgrade/index.md)

### Version migrations[​](./index.md#version-migrations "Direct link to Version migrations")

Review breaking changes and required migration steps for each version.

[Version migrations →](../migrations/index.md)

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before performing operational tasks, ensure you have:

- Access to the Kubernetes cluster with appropriate permissions
- Helm CLI installed and configured
- Backup of critical data (databases, secrets, configurations)
- Maintenance window scheduled (for major upgrades)

---

## Upgrade strategy[​](./index.md#upgrade-strategy "Direct link to Upgrade strategy")

### Version compatibility[​](./index.md#version-compatibility "Direct link to Version compatibility")

The Kaleido Platform uses calendar versioning (CalVer) in the format `YY.MM.PATCH` (e.g., `25.6.0` for June 2025).

### Upgrade path[​](./index.md#upgrade-path "Direct link to Upgrade path")

- Always review release notes before upgrading
- Review the [version migrations guide](../migrations/index.md) for breaking changes
- Test upgrades in a non-production environment first
- Follow the supported upgrade path documented in the migrations guide

---

## Backup strategy[​](./index.md#backup-strategy "Direct link to Backup strategy")

### What to backup[​](./index.md#what-to-backup "Direct link to What to backup")

- **PostgreSQL database**: Platform metadata and configuration
- **Kubernetes secrets**: OAuth credentials, encryption keys
- **Platform configuration**: `Instance`, `Environment`, `Runtime` resources
- **Runtime data**: Blockchain data, IPFS content (if applicable)

### Backup frequency[​](./index.md#backup-frequency "Direct link to Backup frequency")

- **Database**: Daily automated backups with point-in-time recovery
- **Kubernetes resources**: Backup on every significant configuration change
- **Runtime data**: Based on data criticality and compliance requirements

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Perform platform upgrade](../upgrade/index.md)
- [Configure backup procedures](../hadr/backups/index.md)

---

## Additional resources[​](./index.md#additional-resources "Direct link to Additional resources")

- [Getting help](../../../support/overview/index.md)
