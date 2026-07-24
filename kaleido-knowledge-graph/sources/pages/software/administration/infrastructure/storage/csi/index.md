---
title: "Persistent storage"
source: https://docs.kaleido.io/software/administration/infrastructure/storage/csi
scraped_at: 2026-07-24T12:51:43.977Z
---

# Persistent storage

Stateful runtimes store their data on Kubernetes persistent volumes. The platform works with any [Container Storage Interface (CSI)](https://kubernetes-csi.github.io/docs/) driver; provide a StorageClass for the platform to use.

## Persistent volumes[​](./index.md#persistent-volumes "Direct link to Persistent volumes")

Blockchain nodes, IPFS, and, without object storage, the asset, contract, and private data managers require persistent volumes. Both block storage and networked filesystems are supported:

- **Block storage** (cloud block volumes, SAN): preferred for the high-throughput, low-latency I/O of blockchain nodes. Use an SSD-backed StorageClass.
- **Networked filesystems** (NFS and similar): supported where shared or elastically sized capacity is preferred.

Enable volume expansion on the StorageClass; storage requirements grow as chain and IPFS data accumulate. Runtimes that run with a read-only root filesystem also need writable scratch storage, served by ephemeral volumes (`emptyDir` or generic ephemeral volumes) for workspaces and on-disk caches.

The size and quality of storage for each runtime is selected with [storage types](../../../configuration/storage/index.md).

## Volume snapshotting[​](./index.md#volume-snapshotting "Direct link to Volume snapshotting")

For block storage, schedule regular Kubernetes [volume snapshots](https://kubernetes.io/docs/concepts/storage/volume-snapshots/) of runtime volumes so an instance can be recovered. This requires a CSI driver with snapshot support.

Networked filesystems are usually protected by their own provider backup mechanism rather than CSI volume snapshots; use that mechanism for those volumes.

See [Backups](../../../operations/hadr/backups/index.md) for how snapshots fit into backup and disaster recovery.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Choose [storage types](../../../configuration/storage/index.md) for runtimes.
- Continue to [Security](../../../security/overview/index.md).
