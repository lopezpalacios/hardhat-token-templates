---
title: "Backups"
source: https://docs.kaleido.io/software/administration/operations/hadr/backups
scraped_at: 2026-07-24T12:51:48.126Z
---

# Backups

Implement backup strategies to protect your Kaleido Platform data.

---

## Overview[​](./index.md#overview "Direct link to Overview")

This document assumes some familiarity with the Kaleido platform from a DevOps perspective, familiarity with your cloud provider, and experience with backup terminology.

The Kaleido platform is engineered to be resilient and highly available, but it is important for administrators of customer deployments to employ their own backup and disaster recovery procedures in the case of a disaster. This document provides some general guidance and advice but it is necessary to consider your own corporate BCDR requirements to ensure your final implementation satisfies your controls. For more tailored advice, contact your Kaleido support representative.

From the perspective of the platform, there are 5 items that need to have some kind of backup in the event of a disaster:

- Chaindata
- SQL database data
- Encryption Keys
- Secrets
- Platform configuration files

It is important to note that the platform uses its SQL store as the source of truth for what should be deployed as part of the platform itself. This means that you need not backup the actual Kaleido CR resources on the cluster (for example, an `AssetManagerRuntime` CR) as this will be re-grown from the Service Manager database upon a successful recovery.

In following this guide you may also determine it is required to copy your backups out-of-region to ensure availability of the backups in the case of a regional outage, this is a cloud-specific configuration and this generalized guidance is out-of-scope for this document.

## Chaindata[​](./index.md#chaindata "Direct link to Chaindata")

The only stateful apps on the Kaleido platform making use of disk-based persistence are node-type runtimes (Besu, IPFS, etc). This is because by their nature they use on-disk data stores rather than SQL backed storage. The persistent disks attached to those node-type runtimes is the source of truth for your on-chain data and is critical to the continued function of chain infrastructure, middleware, and assets layers. The blockchain ledger is for all intents and purposes the chaindata stored on those disks.

It is vital then that snapshots be taken of the disks on a regular cadence such that in the event of a disaster, the chain is not lost. Kaleido recommends taking frequent backups of these disks in-line with your requirements for recovery time. It might not be necessary to take snapshots of all nodes within a given network, though for ease of recovery should there be a disaster, Kaleido recommends making snapshots all all node-type runtimes disks.

Snapshots of the disks can be taken on-demand through your cloud-provider or automated tooling can be configured to take snapshots on a regular cadence. Kaleido recommends taking regular snapshots via automated tooling (such as [Velero](https://velero.io/)), but the choice of which tooling and cadence to use is dependent on your requirements.

## SQL database data[​](./index.md#sql-database-data "Direct link to SQL database data")

The Platform stores all of its non-chaindata persistence in your associated SQL database. This includes all of the data from the middleware and digital assets/custody layers, but also all of the data that defines the platform itself, including environments and the runtimes/services within. As with the chaindata, the platform and its contained runtimes and services cannot function without the availability of the underlying SQL database, as such it is critical to ensure there is some continuity plan.

In the case that a cloud-provider SQL offering is being used (such as AWS's RDS, or GCP's Cloud SQL) backups should be enabled with point-in-time replication enabled. Additionally, consideration needs to be given as to whether the backups should be copied out-of-region for a layer of redundancy in your backups.

For customers self-hosting an SQL database, you will need to take base backups on a regular cadence and enable WAL streaming to ensure point-in-time recovery at the granularity you require.

## Encryption Keys[​](./index.md#encryption-keys "Direct link to Encryption Keys")

When the platform is initially configured via the Instance CR, encryption keys and their configuration must be named. Whenever the platform stores sensitive information (such as the keys for validator blockchain nodes) that data is encrypted using the named key. Therefore, it is essential that thought is given to the regionality, and safety of the key material.

Without the encryption keys which have encrypted data into the database it is not possible to successfully recover a Kaleido instance even with good chaindata and database backups.

## Secrets[​](./index.md#secrets "Direct link to Secrets")

During configuration of the platform, secrets will be named on the Instance CR which govern controls such as which initial identity provider is to be used. The content of these secrets is required for the recovery of the platform, and therefore should be replicated. In the case that something like External Secrets are being used (that is, secrets bound to Kubernetes but ultimately residing in your cloud provider) backup might be as straightforward as ensuring the secrets are replicated somewhere, but for secrets stored only on cluster ensuring another copy of the content is stored somewhere is essential.

## Platform configuration files[​](./index.md#platform-configuration-files "Direct link to Platform configuration files")

While the platform stores information about its configuration (runtimes, services, networks, etc) internally, some configuration above the level of the Operator is kept by the devops administrator. This includes the helm values files for deployment of the Operator and CRDs, and also the Instance CR itself. As these files define the platform they are not by themselves part of the platform and should be backed up in order to be able to recreate the platform if required.
