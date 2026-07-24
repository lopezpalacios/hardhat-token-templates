---
title: "Version migrations"
source: https://docs.kaleido.io/software/administration/operations/migrations
scraped_at: 2026-07-24T12:51:49.817Z
---

# Version migrations

Check current version:

```
helm list -n ${NAMESPACE}
```

Follow version-specific migration steps when upgrading the Kaleido Platform.

> **Note**: If upgrading across multiple versions, read and apply migration steps for each intermediate version in order.

---

## Standard upgrade procedure[​](./index.md#standard-upgrade-procedure "Direct link to Standard upgrade procedure")

For versions without specific migration steps, follow this procedure:

1. **Mirror new images** to the container registry (see [Software access](../../accessing-software/index.md))
2. **Upgrade the CRDs chart**:

```
helm upgrade -i kaleido-platform-crds -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version ${KALEIDO_VERSION} \  --wait
```
3. **Upgrade the operator chart**:

```
helm upgrade -i kld -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version ${KALEIDO_VERSION} \  --values ./kaleido-values.yaml \  --reset-values
```

> **Important**: The `--reset-values` flag ensures the new chart's default image manifests are used instead of preserving values from the previous release.
4. **Verify the upgrade**:

```
# Check operator chart versionhelm list -n ${NAMESPACE}# Check operator is runningkubectl get pods -n ${NAMESPACE} -l app.kubernetes.io/name=platform-operator-helm# Check Instance statuskubectl get instance kaleidoplatform -n ${NAMESPACE} -o jsonpath='{.status.phase}'
```

---

## v26.6.0[​](./index.md#v2660 "Direct link to v26.6.0")

### Install the operator options RBAC chart[​](./index.md#install-the-operator-options-rbac-chart "Direct link to Install the operator options RBAC chart")

The `platform-operator-options-rbac` chart packages the RBAC the operator needs for its optional integrations. Upcoming releases will **remove** the corresponding rules — NetworkPolicies, cert-manager Certificates, and Ingress — from the main `platform-operator` chart, so the operator will depend on the options RBAC chart for those permissions.

If you have not already installed it, install the options RBAC chart into the operator's namespace now, so these permissions stay in place when they are removed from the operator chart:

```
helm upgrade -i kld-options-rbac -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-options-rbac-helm \  --version ${KALEIDO_VERSION} \  --set serviceAccount.name=kld-platform-operator
```

The chart enables the Roles for Ingress, cert-manager, NetworkPolicies, and PodDisruptionBudgets by default; toggle the values to match the options you run. See [Install the options RBAC](../../installation/operator/index.md#install-the-options-rbac) and [RBAC permissions](../../installation/rbac/index.md) for details.

---

## v26.4.2[​](./index.md#v2642 "Direct link to v26.4.2")

### Service account name change[​](./index.md#service-account-name-change "Direct link to Service account name change")

The `ServiceAccount` name created in the `platform-operator` chart has changed from `{{ .Release.Name }}-controller-manager` to `{{ .Release.Name }}`. This is now the default `ServiceAccount` name, and if you use the default value from the docs it will be simply the `fullnameOverride` value which is `platform-operator`. The chart upgrade handles the migration automatically, but if for any reason you have associated other `RoleBindings` with the previous `-controller-manager` suffixed name you will need to update them, or set `serviceAccount.name` manually. For example, this would be the case if you had a `RoleBinding` with the previous name managed outside of the chart, and wanted to preserve the original `ServiceAccount` name:

```
fullnameOverride: platform-operator# ...serviceAccount:  create: true  name: platform-operator-controller-manager
```

Set the `serviceAccount.name` value for the `platform-monitoring-helm` chart to match the `platform-operator` service account name if you have it installed for metrics.

```
SERVICEACCOUNT_NAME=$(kubectl get sa -l app.kubernetes.io/name=platform-operator-helm -o custom-columns=NAME:.metadata.name --no-headers)
```

```
fullnameOverride: platform-operator-monitoring# ...serviceAccount:  create: true  name: $SERVICEACCOUNT_NAME
```

## v26.4.1[​](./index.md#v2641 "Direct link to v26.4.1")

### Besu FAST sync mode removed[​](./index.md#besu-fast-sync-mode-removed "Direct link to Besu FAST sync mode removed")

Besu no longer supports the `FAST` sync mode as of environment version `v26.4.1`. Any `BesuNodeService` still configured with `syncMode: FAST` must be updated to `FULL` or `SNAP` before upgrading the environment to `v26.4.1` or later. The platform will **prevent** the environment version upgrade until the configuration is corrected.

Before upgrading, update the service configuration through the Kaleido console or API before retrying the environment upgrade.

---

## v25.8.0[​](./index.md#v2580 "Direct link to v25.8.0")

### Removal of Redis requirement[​](./index.md#removal-of-redis-requirement "Direct link to Removal of Redis requirement")

As of version `v25.8.0`, the Kaleido platform does not require a Redis cluster. You may delete any Redis cluster you were using previously and remove the `redis` configuration section from the `Instance` CR after upgrading to this version.

After completing the platform upgrade, add the following features to the `Instance` CR to enable the latest Key Manager V2 API.

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - km-v2      - km-v2-ui
```

---

## v25.6.x[​](./index.md#v256x "Direct link to v25.6.x")

### Platform environment versions support[​](./index.md#platform-environment-versions-support "Direct link to Platform environment versions support")

As of version `v25.6.0`, the Kaleido platform support environments at different versions, which has changed how runtime images and software versions are related.

Previously, the platform version alone determined the images for all of the components running within the platform, but with this release this has changed. Each kaleido platform contains a supported set of environment versions, users of the platform can configure version per environment resulting in a different set of runtime image versions for services and runtimes executing within the environment.

These environment versions are shipped as separate manifests of images within the platform software package.

This results in some changes to the software installation and upgrade procedure and as such you will have to perform the following migration steps when moving from an earlier version prior to `v25.6.0`:

#### Migration Steps[​](./index.md#migration-steps "Direct link to Migration Steps")

> **⚠️ BACKUP BEFORE MIGRATION ⚠️**
>
> **Kaleido Values File**: Ensure a copy of the kaleido-values.yaml file is taken before commencing the below steps

The scripts for extracting, verifying and mirroring the required images for the platform package have changed as the software package now contains multiple manifests images for the platform and for the support environment versions.

Follow the latest mirroring instructions for the target cloud provider.

Changes are required to the kaleido values file used to configure the platform operator.

Additional config arguments are required to be provided to the platform operator controller via the values file. Specifically we now provide the location of the `environment-manifests` bundle as supplied in the Helm values for the operator helm package.

Also, the name of the Operator image has changed. The name of the operator image is now `kaleido-platform-operator`.

Update `kaleido-values.yaml` as follows:

**Before (no arguments, legacy name)**

```
controllerManager:  manager:    image:      repository: <Registry URL>/kaleido/operator
```

**After (controller arguments, new name)**

```
controllerManager:  manager:    args:    - --health-probe-bind-address=:8081    - --metrics-bind-address=0.0.0.0:8080    - --operator-config=/etc/kaleido/config.yaml    - --release-manifest=/etc/kaleido/manifest.yaml    - --environment-manifests=/etc/kaleido/environment-manifests.yaml    - --leader-elect    image:      repository: <Registry URL>/kaleido/kaleido-platform-operator
```

### Encryption Configuration and Key Rotation[​](./index.md#encryption-configuration-and-key-rotation "Direct link to Encryption Configuration and Key Rotation")

As of version `v25.6.0`, the Kaleido platform introduces enhanced encryption configuration management with support for key rotation. Following the upgrade to `v25.6.0`, enable the `platform-secrets-manager-v2` feature in the `Instance` specification to trigger the secrets migration and enable key rotation support. Additionally, this release includes the deprecation of legacy encryption field configuration in favor of a unified `encryption` configuration block on `Instance`.

> **CRITICAL**: A `platform-secrets-manager-v2` feature **must** be toggled following an upgrade to v25.6.0, this migrates all encrytped sensistive data to a new database format that allows for key rotation. The update to the new `encryption` configuration format is **required** before performing any key rotation operations. Key rotation functionality will only work with the new configuration format.

The following legacy encryption fields are deprecated and will be removed in a future release:

- `localEncryption` - replaced by `encryption.localAES`
- `awsKMS` - replaced by `encryption.awsKMS`
- `keyVault` - replaced by `encryption.azKeyVault`
- `gcpKMS` - replaced by `encryption.gcloudKMS`

> **IMPORTANT**: While the legacy fields are still supported for backward compatibility, it is strongly recommended to migrate to the new `encryption` configuration as part of upgrading to `v25.6.x` or newer. The new configuration is required for doing a key rotation.

#### Migration Steps[​](./index.md#migration-steps-1 "Direct link to Migration Steps")

> **⚠️ BACKUP BEFORE MIGRATION ⚠️**
>
> **Database Backup**: Create a complete backup of the PostgreSQL database before migrating encryption configuration. This ensures encrypted data can be recovered if any issues occur during the migration process.
>
> **Local Encryption Key Backup**: If using local encryption, securely backup encryption key(s) before migration. Store the key material in a secure location separate from the Kubernetes cluster. Loss of the encryption key may result in permanent data loss.

To migrate secrets data to the new encryption configuration, update the `Instance` specification with the `platform-secrets-manager-v2` feature enabled:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - platform-secrets-manager-v2# ...
```

During the migration process:

1. **Database Schema Updates**: New tables and columns are created to support the enhanced secrets system
2. **Automatic Migration**: Platform services will automatically migrate existing encrypted data to the new data format
3. **Dual Compatibility**: During migration, both old and new encrypted data formats are supported

This will cause all `kaleidoplatform-am-*`, `kaleidoplatform-sm-*`, `*-kmr-*` and `*-amr-*` pods to restart, and their database migrations to re-run with the secrets migration process activated. See [Verification](./index.md#verification) for how to verify the migration was successful. The following API resources are updated as part of the migration:

- Filesets and credsets for services (includes Besu network genesis, node keys, IPFS swarm keys, Basic auth credentials, TLS certificates, etc.)
- Client secrets for applications and identity providers
- Key manager Wallet/keystore credentials including HDWallet seed phrases
- Asset manager variables

Following the secrets migration, to perform a key rotation, first move existing encryption settings under the new `encryption` property in the `Instance` specification:

**Before (legacy configuration):**

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  localEncryption:    secret:      name: kaleidoplatform-encryption      key: fieldEncryptionKey# ...
```

**After (new configuration):**

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  encryption:    type: localAES    localAES:      secret:        name: kaleidoplatform-encryption        key: fieldEncryptionKey# ...
```

For cloud-based encryption providers, the migration follows the same pattern:

**AWS KMS migration:**

```
# BeforeawsKMS:  keyId: "your-key-id"  region: "us-east-1"# Afterencryption:  type: awsKMS  awsKMS:    keyId: "your-key-id"    region: "us-east-1"
```

**Azure Key Vault migration:**

```
# BeforekeyVault:  keyName: "your-key-name"  vaultName: "your-vault"# Afterencryption:  type: azKeyVault  azKeyVault:    keyName: "your-key-name"    vaultName: "your-vault"
```

**GCP KMS migration:**

```
# BeforegcpKMS:  keyResourceName: "@KEY_RESOURCE_NAME@"# Afterencryption:  type: gcloudKMS  gcloudKMS:    keyResourceName: "@KEY_RESOURCE_NAME@"
```

#### Verification[​](./index.md#verification "Direct link to Verification")

After upgrading to v25.6.x, verify the migration was successful. If Kubernetes pod logs are aggregated to a search solution such as Elastic, Loki, or similar, search for the following terms across the platform microservices:

- `"Starting automatic secrets data migration"`
- `"Completed automatic secrets data migration"`

For pods that have the following labels:

- `app.kubernetes.io/component=keymanagerservice,type=migrations`
- `app.kubernetes.io/component=assetmanagerservice,type=migrations`
- `app.kubernetes.io/component=servicemanager`
- `app.kubernetes.io/component=accessmanager`

Alternatively you can check the logs for the relevant pods:

```
$ kubectl get pods -n $NAMESPACE | grep -E "(kaleidoplatform|kms-|ams-)" | grep -E "(am-|sm-|kms-|ams-)" | grep -v migrations | awk '{print $1}' | xargs -I {} sh -c 'echo "=== Checking {} ===" && kubectl logs {} -n $NAMESPACE | grep "Completed automatic secrets data migration" || echo "No migration message found"'
```

#### Key Rotation Support[​](./index.md#key-rotation-support "Direct link to Key Rotation Support")

The new encryption configuration supports key rotation capabilities that enable seamless key rotation without service interruption. For detailed information on how to configure and use key rotation, see the [Encryption overview](../../security/encryption/overview/index.md) documentation.

---

## v24.5.x[​](./index.md#v245x "Direct link to v24.5.x")

### Deployment zones and Storage types[​](./index.md#deployment-zones-and-storage-types "Direct link to Deployment zones and Storage types")

As of version `v24.5.0`, the Kaleido platform provides more granular controls of scheduling, topology, and storage for devops administrators in the form of two user-friendly abstractions: deployment zones and storage types. See the [Pod scheduling](../../configuration/pod-scheduling/index.md) configuration docs for how to configure each respectively within `.spec.runtimes`.

Enable via `Instance` configuration both deployment zones and storage types as part of upgrading to `v24.5.x` or newer.

When enabling deployment zones and storage types, the platform's Service Manager will automatically update existing runtimes' CRD configuration so that the operator can use the deployment zones and storage types to reschedule the underlying `Pods` and update the `PersistentVolumeClaims` where necessary.

> **NOTE**: the core platform microservices are not impacted by this migration and still rely on `.spec.tolerations` and `.spec.affinity` to control their scheduling. Core platform microservices do not use persistent storage.

Existing runtimes will automatically be associated to the default deployment zone provided, and the underlying runtime pods will immediately begin scheduling onto Kubernetes workers adhering to the selector defined within the zone.

Existing stateful runtimes will have their underlying storage "migrated" to the first storage type that has the same `className` as the runtime's `PersistentVolumeClaim`. Therefore, the `StorageClass` (or possibly classes over time) configured on the `Instance`, must having a corresponding storage type provided to ensure successful migration of all stateful runtimes. Depending on the defined minimum and/or fixed sizes provided for the storage type, a runtime's `PersistentVolumeClaim` may be expanded to meet the minimum size, or match the fixed size. If the CSI driver(s) does not support volume expansion, consider providing a storage type with a minimum size to match the smallest `PersistentVolumeClaim`, and then a fixed size storage type for all future stateful runtimes.

---

## v24.2.4[​](./index.md#v2424 "Direct link to v24.2.4")

### podSecurityContext for Besu node services[​](./index.md#podsecuritycontext-for-besu-node-services "Direct link to podSecurityContext for Besu node services")

If you are running a version of the Kaleido platform earlier than `v24.2.4` and followed the non-advanced installation guide, you will be using an `Instance` CR specification that does not include the `podSecurityContext` setting.

This will prevent some services, including Besu node services, from starting once the upgrade has taken place. Before doing the upgrade, manually add the `podSecurityContext` section with `fsGroup: 1001` to the existing `Instance` CR (see [Create platform instance](../../installation/instance/index.md)). This applies to all cloud service providers. Due to limitations with `KinD` clusters, the `podSecurityContext` section is not honored correctly for existing PVCs. For development environments using `KinD`, create new Besu node services in the existing Besu network.

---

## v23.12.x[​](./index.md#v2312x "Direct link to v23.12.x")

### mTLS Intermediary Removal[​](./index.md#mtls-intermediary-removal "Direct link to mTLS Intermediary Removal")

Before version `v23.12.0`, the operator would receive an issuer for mTLS certificates via the following platform instance configuration:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  mtls:    enabled: true    issuer:      kind: Issuer      name: selfsigned-ca
```

It would then use the provided issuer to generate its own CA certificate and intermediary issuer for signing the internal mTLS certificates the platform uses.

In order to allow for more control over what CA has signed the internal mTLS certificates, as well as remove the `Issuer` privileges to Cert Manager's APIs, the operator will now issue mTLS certificates directly from the provided issuer reference. As part of upgrading to `v23.12.x` or newer, ensure the Cert Manager issuer being provided is not of the type self-signed as described in the Cert Manager [documentation](https://cert-manager.io/docs/reference/api-docs/#cert-manager.io/v1.SelfSignedIssuer), and has at least one CA certificate in the trust chain. Otherwise, the platform microservices will fail to trust each other via mTLS. In the example above, the Issuer `selfsigned-ca` is a [CA Issuer](https://cert-manager.io/docs/reference/api-docs/#cert-manager.io/v1.CAIssuer) created from a self signed CA Certificate.

If you wish to continue using the intermediary CA the operator mode, you can configure the instance to use it like so (the created `Issuer` is named `${INSTANCE_NAME}-ca`):

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  mtls:    enabled: true    issuer:      kind: Issuer      name: kaleidoplatform-ca
```

You can also disable mTLS temporarily if needed:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  mtls:    enabled: false
```
