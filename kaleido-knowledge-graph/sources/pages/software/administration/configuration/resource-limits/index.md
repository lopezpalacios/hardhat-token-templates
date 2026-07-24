---
title: "Resource limits"
source: https://docs.kaleido.io/software/administration/configuration/resource-limits
scraped_at: 2026-07-24T12:51:35.000Z
---

# Resource limits

Configure CPU and memory resource requests and limits for platform components.

---

## Runtime sizes[​](./index.md#runtime-sizes "Direct link to Runtime sizes")

The runtime size is an abstraction for the amount of CPU/memory a runtime uses. Configure the default size:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    defaultSize: Small
```

Available sizes: `Small`, `Medium`, `Large`, `ExtraLarge`

Indivdidual runtimes can be created with a different size from the Instance `defaultSize`. The platform has defined appropriate CPU and Memory requests for each size per runtime type. You can update the runtime's size to accommodate increases in runtime usage.

---

## Storage quotas[​](./index.md#storage-quotas "Direct link to Storage quotas")

When quotas are enabled, the total of runtime storage across all accounts for a given storage type is metered and enforced:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    storageTypes:      - name: default        className: standard-block        defaultSize: 2Gi        minSize: 1Gi        maxSize: 10Gi        quota: 500Gi
```

- **minSize/maxSize**: Bounds for user-specified storage
- **quota**: Total storage limit across all accounts
- **fixedSize**: Prevents users from specifying storage size

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure network policies](../network-policies/index.md)
- Review [Operations](../../operations/overview/index.md)
