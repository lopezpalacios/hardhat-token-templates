---
title: "Storage configuration"
source: https://docs.kaleido.io/software/administration/configuration/storage
scraped_at: 2026-07-24T12:51:35.459Z
---

# Storage configuration

Configure persistent and ephemeral storage for platform runtimes.

---

## Storage class[​](./index.md#storage-class "Direct link to Storage class")

Provide a custom `StorageClass` for persistent and ephemeral storage:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  storageClass: "<CUSTOM_STORAGECLASS>"
```

---

## Storage types[​](./index.md#storage-types "Direct link to Storage types")

Stateful runtimes requiring persistent storage can use storage types to choose the size and quality of runtime storage:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    defaultStorageType: default    storageTypes:      - displayName: Default        description: Standard block storage        name: default        accessModes:          - ReadWriteOnce        className: standard-block        annotations: {}        defaultSize: 2Gi        # Optional limits        # minSize: 1Gi        # maxSize: 10Gi        # quota: 500Gi        # fixedSize: 50Gi
```

> **Note**: Block storage is recommended for all high-performance use cases. Networked filesystem storage is not recommended.

---

## Scratch storage[​](./index.md#scratch-storage "Direct link to Scratch storage")

For runtimes requiring writeable scratch storage, configure either `emptyDir` or ephemeral volumes:

### EmptyDir (default)[​](./index.md#emptydir-default "Direct link to EmptyDir (default)")

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    scratchStorage:      type: EmptyDir
```

### Ephemeral storage[​](./index.md#ephemeral-storage "Direct link to Ephemeral storage")

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    scratchStorage:      type: Ephemeral      ephemeral:        accessModes:          - ReadWriteMany        className: nfs
```

`emptyDir` volumes are cheaper and allow for faster `Pod` scheduling, but use space on underlying host volumes. Ephemeral storage is more expensive but provides isolation.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure resource limits](../resource-limits/index.md)
- Review [Operations](../../operations/overview/index.md)
