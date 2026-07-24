---
title: "Platform installation"
source: https://docs.kaleido.io/software/administration/installation/overview
scraped_at: 2026-07-24T12:51:46.608Z
---

# Platform installation

After setting up your [infrastructure](../../infrastructure/overview/index.md) and [security](../../security/overview/index.md) dependencies, install the Kaleido Platform operator and create your platform instance.

---

## Installation overview[​](./index.md#installation-overview "Direct link to Installation overview")

The Kaleido Platform installation consists of three main components:

1. **Custom Resource Definitions (CRDs)** - Extend Kubernetes with Kaleido-specific resources
2. **Operator** - Manages the lifecycle of platform components. It watches for the Instance CR, amongst other CRD's, to deploy the Kaleido Platform services
3. **Instance** - CR responsible for defining the Kaleido Platform configuration

![Platform Instance Architecture](../../../../../assets/docs.kaleido.io/software/images/instance.png)

---

## Installation steps[​](./index.md#installation-steps "Direct link to Installation steps")

### 1. Verify and mirror images (required for production)[​](./index.md#1-verify-and-mirror-images-required-for-production "Direct link to 1. Verify and mirror images (required for production)")

Before installing the platform, verify container image signatures using Cosign and mirror images to your private registry.

[Access the software →](../../accessing-software/index.md)

### 2. Install Custom Resource Definitions[​](./index.md#2-install-custom-resource-definitions "Direct link to 2. Install Custom Resource Definitions")

A cluster administrator installs the Kaleido Platform CRDs, and optionally the validation webhook, to extend your Kubernetes API.

[Install CRDs →](../crds/index.md)

### 3. Review RBAC permissions[​](./index.md#3-review-rbac-permissions "Direct link to 3. Review RBAC permissions")

Discover the permissions the operator needs for the release you are installing, and grant them to the installing user.

[RBAC permissions →](../rbac/index.md)

### 4. Install the operator[​](./index.md#4-install-the-operator "Direct link to 4. Install the operator")

Install the options RBAC and deploy the Kaleido Platform operator using Helm.

[Install operator →](../operator/index.md)

### 5. Create platform instance[​](./index.md#5-create-platform-instance "Direct link to 5. Create platform instance")

Create and configure your Kaleido Platform instance, then verify it is running.

[Create instance →](../instance/index.md)

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before proceeding with installation, ensure you have completed:

- [Infrastructure](../../infrastructure/overview/index.md) - Kubernetes cluster, networking, DNS, database, storage
- [Security](../../security/overview/index.md) - network security, encryption, TLS certificates, identity provider

---

## Required credentials[​](./index.md#required-credentials "Direct link to Required credentials")

You will need:

- JFrog Artifactory credentials (for pulling Helm charts and container images)
- Kubernetes cluster access with appropriate permissions
- Private container registry credentials (if mirroring images)

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Install CRDs →](../crds/index.md)
