---
title: "GCP Cloud Storage"
source: https://docs.kaleido.io/software/administration/infrastructure/storage/gcp-storage
scraped_at: 2026-07-24T12:51:44.719Z
---

# GCP Cloud Storage

Configure GCP Cloud Storage for the Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- GCP Cloud Storage bucket created
- Service account with storage permissions

See [Create buckets](https://cloud.google.com/storage/docs/creating-buckets) for Cloud Storage setup.

---

## Instance configuration[​](./index.md#instance-configuration "Direct link to Instance configuration")

Enable Cloud Storage in the instance configuration. See [Object storage](../../../configuration/object-storage/index.md).

---

## Node pool scopes[​](./index.md#node-pool-scopes "Direct link to Node pool scopes")

If an `accountKey` is not specified, access to GCP Cloud Storage is determined by the service account of the Kubernetes node pool. The default role for a GCP node pool includes the scope `https://www.googleapis.com/auth/devstorage.read`, which is not sufficient for write operations.

Create a node pool with read/write scope:

```
gcloud container node-pools create new-pool \  --cluster <cluster-name> \  --zone <gcp-zone> \  --num-nodes 3 \  --scopes https://www.googleapis.com/auth/devstorage.read_write,https://www.googleapis.com/auth/servicecontrol,https://www.googleapis.com/auth/service.management.readonly,https://www.googleapis.com/auth/trace.append \  --machine-type=e2-standard-4
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Enable it in the [object storage configuration](../../../configuration/object-storage/index.md).
- Optionally configure [GCP Cloud KMS encryption](../../../security/encryption/gcp-kms/index.md).
