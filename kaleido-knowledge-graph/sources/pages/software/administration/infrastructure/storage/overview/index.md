---
title: "Storage"
source: https://docs.kaleido.io/software/administration/infrastructure/storage/overview
scraped_at: 2026-07-24T12:51:45.027Z
---

# Storage

The platform uses two kinds of storage:

- **Persistent storage** (required): stateful runtimes, such as blockchain nodes and IPFS, store data on Kubernetes persistent volumes provisioned through a CSI driver. Without object storage, the asset, contract, and private data managers also use persistent storage. See [Persistent storage](../csi/index.md).
- **Object storage** (optional, recommended for production): the contract, asset, and private data managers prefer object storage for large files. It is more cost-effective than persistent storage and lets those runtimes run active/active.

## Object storage providers[​](./index.md#object-storage-providers "Direct link to Object storage providers")

- [AWS S3](../aws-s3/index.md)
- [Azure Blob Storage](../azure-blob/index.md)
- [GCP Cloud Storage](../gcp-storage/index.md)

> Migration between object storage and persistent storage is not currently supported.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Review [Persistent storage](../csi/index.md) requirements.
- Continue to [Security](../../../security/overview/index.md).
