---
title: "Disaster recovery"
source: https://docs.kaleido.io/software/administration/operations/hadr/disaster-recovery
scraped_at: 2026-07-24T12:51:48.435Z
---

# Disaster recovery

Restore your Kaleido Platform from backups in the event of a disaster.

---

## Overview[​](./index.md#overview "Direct link to Overview")

This document covers the procedures for restoring a Kaleido Platform installation from backups. It assumes that backups have been taken in line with the guidance in the [backups](../backups/index.md) document, and that you are familiar with the Kaleido platform from a DevOps perspective.

The full steps for restoration depend entirely on the nature of the disaster (either actual or simulated), but this section offers guidance assuming that all required data was correctly backed up and an installation into a totally new cluster. At a high level the steps are:

- [Overview](./index.md#overview)
- [Understanding the data model](./index.md#understanding-the-data-model)
- [Block storage: chain, the canonical source of truth](./index.md#block-storage-chain-the-canonical-source-of-truth)
- [PostgreSQL: the platform's state](./index.md#postgresql-the-platforms-state)
- [Restore procedure](./index.md#restore-procedure)
- [1. Restore the PostgreSQL database](./index.md#1-restore-the-postgresql-database)
- [2. Restore chaindata volumes](./index.md#2-restore-chaindata-volumes)
- [3. Restore secrets and encryption keys](./index.md#3-restore-secrets-and-encryption-keys)
- [4. Prepare the cluster](./index.md#4-prepare-the-cluster)
- [5. Deploy the operator](./index.md#5-deploy-the-operator)
- [6. Reapply the Instance CR](./index.md#6-reapply-the-instance-cr)
- [7. Verify the restored platform](./index.md#7-verify-the-restored-platform)
- [Next steps](./index.md#next-steps)

---

## Understanding the data model[​](./index.md#understanding-the-data-model "Direct link to Understanding the data model")

Before starting a restore, it helps to understand where data lives and what each layer recovers.

### Block storage: chain, the canonical source of truth[​](./index.md#block-storage-chain-the-canonical-source-of-truth "Direct link to Block storage: chain, the canonical source of truth")

Stateful node runtimes (Besu, IPFS, etc.) write directly to `PersistentVolumeClaim`-backed disk persistence rather than PostgreSQL. This on-chain data is the canonical record of the blockchain ledger and cannot be reconstructed from the database alone.

### PostgreSQL: the platform's state[​](./index.md#postgresql-the-platforms-state "Direct link to PostgreSQL: the platform's state")

The platform stores all of its state across multiple databases within a single PostgreSQL RDBMS:

- **Platform database** — the service manager's database containing all environment, runtime, and service definitions. This is what the operator reads to "regrow" the platform's Kubernetes resources. You do not need to back up individual CRs (e.g. `AssetManagerRuntime`) because the operator recreates them from this database.
- **Service databases** — individual databases for middleware and digital-asset runtimes (FireFly, key manager, token indexer, etc.) containing off-chain application state such as transaction history, event streams, and indexed data.

Both categories live in the same RDBMS instance. A single database restore (or PITR) recovers all of them together.

---

## Restore procedure[​](./index.md#restore-procedure "Direct link to Restore procedure")

### 1. Restore the PostgreSQL database[​](./index.md#1-restore-the-postgresql-database "Direct link to 1. Restore the PostgreSQL database")

Restoration is specific to your database hosting:

- **Cloud-managed** (RDS, Cloud SQL, Azure PostgreSQL): use your provider's point-in-time recovery (PITR) to restore to a timestamp as close to the disaster as possible
- **Self-hosted**: restore from your most recent base backup and replay WAL archives to the target recovery point

The restored database must be reachable from the target cluster and must use the same connection credentials (or update the Instance CR / secrets to match).

### 2. Restore chaindata volumes[​](./index.md#2-restore-chaindata-volumes "Direct link to 2. Restore chaindata volumes")

For each node runtime whose disk was backed up:

1. Create a `PersistentVolume` (PV) from the disk snapshot in your cloud provider
2. Create a `PersistentVolumeClaim` (PVC) in the target namespace with the **same name** as the original

The naming convention the operator and platform uses is deterministic from the runtime IDs — the StatefulSet's `volumeClaimTemplate` names PVCs as `data-<runtime-id>-<component-name>-0`. When the operator later reconciles the runtime, the StatefulSet it creates will bind to the existing PVC by name rather than provisioning a new empty volume. See [Internal orchestration](../../../internal-orchestration/index.md) for more details about component and pod naming for runtimes.

Use your restored Postgres database and query the service manager runtimes table to see the ID to use for your volume name.

> **NOTE**: If a PVC with the matching name does not exist, the operator will provision a new empty volume and the node will need to resync from the network. For large chains this can take significant time — restoring from a snapshot is strongly preferred. You must need at least one validator node to been have snapshotted successfully to recover a chain with guaranteed finality.

Using [Velero](https://velero.io/) to restore the PVCs is a good way to ensure the data is restored correctly and quickly.

### 3. Restore secrets and encryption keys[​](./index.md#3-restore-secrets-and-encryption-keys "Direct link to 3. Restore secrets and encryption keys")

Before deploying the operator or Instance CR, ensure these are present in the target namespace:

- **OAuth secret** — referenced by `spec.oauth` on the Instance CR, containing OIDC client configuration
- **Encryption key access** — the platform encrypts sensitive data (validator keys, API credentials) in PostgreSQL using your configured encryption provider. The key material must be accessible from the new cluster:
- **AWS KMS / GCP KMS / Azure Key Vault**: ensure the new cluster's IAM identity has access to the same key
- **Local AES**: the secret containing the AES key must be restored to the namespace
- **Any additional secrets** referenced by the Instance CR (mTLS certificates, custom CA bundles, etc.)

If you use an external secrets operator (e.g. External Secrets, Sealed Secrets), verify that your secret store is reachable from the new cluster and that synced secrets are present before proceeding.

> **Without the encryption keys, the platform cannot decrypt data in the restored database.** This makes encrypted data (and by extension the entire platform) unrecoverable even if all other backups are perfect.

### 4. Prepare the cluster[​](./index.md#4-prepare-the-cluster "Direct link to 4. Prepare the cluster")

Follow the standard installation prerequisites on the new cluster:

- Install the Kaleido CRDs at the **same version** as the original cluster
- Install prerequisite components (cert-manager, ingress controller, external-dns, etc.)
- Ensure the target namespace exists and matches the original namespace name

### 5. Deploy the operator[​](./index.md#5-deploy-the-operator "Direct link to 5. Deploy the operator")

Deploy the operator using the **same version and Helm values** as the original cluster. The operator must be deployed into the same namespace to match the naming conventions used by the restored PVCs and database references.

See [Install the platform operator](../../../installation/operator/index.md) for the standard procedure.

### 6. Reapply the Instance CR[​](./index.md#6-reapply-the-instance-cr "Direct link to 6. Reapply the Instance CR")

Apply the Instance CR from your backup:

```
kubectl apply -f kaleidoplatform.yaml
```

The operator will:

1. Start the control plane (API gateway, service manager, access manager, UI)
2. The service manager reads its PostgreSQL database and discovers all previously configured environments, services, and runtimes
3. The operator reconciles these into Kubernetes resources — creating Deployments, StatefulSets, Services, etc.
4. StatefulSets for node runtimes bind to the pre-provisioned PVCs by name, mounting the restored chaindata
5. Middleware runtimes reconnect to their existing service databases in the restored PostgreSQL

This "regrow" process is the same mechanism the operator uses during normal reconciliation — the database is the source of truth, and Kubernetes resources are derived from it.

### 7. Verify the restored platform[​](./index.md#7-verify-the-restored-platform "Direct link to 7. Verify the restored platform")

After the operator has reconciled:

- Check that all platform pods reach `Ready` state
- Verify the control plane is accessible via the API gateway
- Confirm that blockchain nodes are synced and participating in the network
- Verify middleware runtimes (FireFly, key manager, etc.) can query their data
- Test end-to-end transaction submission through the platform API

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Review [Backups](../backups/index.md) to ensure your backup procedures cover all data layers
- Review [High availability](../high-availability/index.md) to reduce the likelihood of needing DR
