---
title: "Object storage"
source: https://docs.kaleido.io/software/administration/configuration/object-storage
scraped_at: 2026-07-24T12:51:33.857Z
---

# Object storage

Enable object storage on the instance so the contract, asset, and private data managers store large files in object storage rather than on persistent volumes. Provision the object storage and its access first (see [Storage](../../infrastructure/storage/overview/index.md)); the settings below tell the platform which storage object to use based on your provider.

Set exactly one provider block. Access uses workload identity (IRSA, Microsoft Entra Workload ID, or GKE Workload Identity) by default; supply an `accessKey` or `accountKey` secret only when using static credentials.

## AWS S3[​](./index.md#aws-s3 "Direct link to AWS S3")

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  awsS3:    bucket: "<S3_BUCKET_NAME>"    region: "<AWS_REGION>"    # Optional: server-side encryption header, AES256 or aws:kms    serverSideEncryption: AES256    # Optional: path prefix within the bucket    # pathPrefix: folderA/folderB    # Optional: static credentials instead of IRSA    # accessKey:    #   secretName: <secret-with-access-key>    # Optional: role to assume for bucket access    # accessRole: <access-role>
```

See [AWS S3](../../infrastructure/storage/aws-s3/index.md) for the bucket and IAM requirements.

## Azure Blob Storage[​](./index.md#azure-blob-storage "Direct link to Azure Blob Storage")

```
spec:  azureBlob:    accountName: "<STORAGE_ACCOUNT_NAME>"    storageContainer: "<STORAGE_CONTAINER>"    # Optional: path prefix within the container    # pathPrefix: folderA/folderB    # Optional: static credentials instead of workload identity    # accountKey:    #   secretName: <secret-with-account-key>
```

See [Azure Blob Storage](../../infrastructure/storage/azure-blob/index.md) for the storage account and role requirements.

## GCP Cloud Storage[​](./index.md#gcp-cloud-storage "Direct link to GCP Cloud Storage")

```
spec:  gcpCloudStorage:    projectId: "<GOOGLE_PROJECT_ID>"    bucket: "<GCP_BUCKET_NAME>"    # Optional: path prefix within the bucket    # pathPrefix: folderA/folderB    # Optional: static credentials instead of workload identity    # accountKey:    #   secretName: <secret-with-service-account>
```

See [GCP Cloud Storage](../../infrastructure/storage/gcp-storage/index.md) for the bucket and access requirements, including the node pool scopes needed when a service account key is not supplied.

> Migration between object storage and persistent storage is not currently supported.
