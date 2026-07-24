---
title: "Kubernetes"
source: https://docs.kaleido.io/software/administration/infrastructure/kubernetes
scraped_at: 2026-07-24T12:51:40.360Z
---

# Kubernetes

The Kaleido Enterprise platform runs as a set of workloads on Kubernetes, installed and reconciled from the custom resources described in the [architecture reference](../../architecture/index.md). The cluster supplies the compute, the custom resource APIs, and the storage and networking the platform builds on.

Kaleido does not provide Kubernetes. The platform is designed to run on any conformant cluster. Work with your platform engineering and compliance teams to run clusters that meet your organization's performance, security, and operational standards.

## Version support[​](./index.md#version-support "Direct link to Version support")

**Recommended version**: 1.33 **Worker node OS and architecture**: linux/amd64

Tested versions:

- 1.30, 1.31, 1.32 (end of life)
- 1.33
- 1.34
- 1.35

## Cluster requirements[​](./index.md#cluster-requirements "Direct link to Cluster requirements")

The platform installs its own custom resource definitions and a namespace-scoped control plane. A Kubernetes cluster running the platform provides:

- **Custom resource definitions**: cluster-admin access to install the platform CRDs and operator, during [installation](../../installation/overview/index.md).
- **Secrets encryption**: encryption at rest for Kubernetes Secrets, using a KMS-backed [EncryptionConfiguration](https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/) or your provider's secrets encryption. The platform stores sensitive material such as private keys in Secrets.
- **Networking**: a Container Network Interface (CNI) dataplane, and an `Ingress` controller to expose the platform, with optional network policy enforcement. See [Networking](../networking/overview/index.md).
- **DNS**: resolvable records for the platform hostnames. See [DNS](../dns/overview/index.md).
- **Persistent storage**: a Container Storage Interface (CSI) driver and StorageClass for stateful runtimes in chain infrastructure. Object storage is optional but recommended for blob filestores; see [Object storage](../storage/overview/index.md).
- **Database**: a PostgreSQL instance reachable from the cluster. See [Database](../database/overview/index.md).

### Recommended features[​](./index.md#recommended-features "Direct link to Recommended features")

- [Network policies](../../configuration/network-policies/index.md)
- **Workload identity**: federated identity so platform workloads reach cloud encryption, signing, and storage without static credentials. See [Security](../../security/overview/index.md).

### Optional integrations[​](./index.md#optional-integrations "Direct link to Optional integrations")

- [External DNS](../dns/externaldns/index.md)
- [cert-manager](https://cert-manager.io/)
- [Istio](../../../tutorials/istio/index.md)

## Supported distributions[​](./index.md#supported-distributions "Direct link to Supported distributions")

The following distributions are supported, each with a reference tutorial that provisions an example cluster and its prerequisite services. The tutorials are worked examples, not production-ready configurations; consult your platform engineering teams to meet your organization's standards.

### AWS EKS[​](./index.md#aws-eks "Direct link to AWS EKS")

[AWS EKS tutorial](../../../tutorials/aws/index.md)

- IAM Roles for Service Accounts (IRSA) for credential-free access to AWS APIs
- Managed node groups
- Amazon Elastic Block Store (EBS) Container Storage Interface (CSI) driver, with an SSD-backed StorageClass
- Amazon Virtual Private Cloud Container Network Interface (VPC CNI)
- Route 53 with ExternalDNS
- Network Load Balancer fronting the ingress controller, with optional PrivateLink for internal access
- Elastic Container Registry (ECR) for mirrored images
- AWS Key Management Service (KMS) for encryption and signing, and Amazon S3 for object storage

### Azure AKS[​](./index.md#azure-aks "Direct link to Azure AKS")

[Azure AKS tutorial](../../../tutorials/azure/index.md)

- Microsoft Entra Workload ID, through a user-assigned managed identity with federated credentials
- Managed CSI disk driver with a disk encryption set
- Azure DNS with ExternalDNS
- Azure Load Balancer fronting the ingress controller
- Azure Container Registry (ACR) for mirrored images
- Azure Key Vault for encryption and signing
- Azure Database for PostgreSQL flexible server

### Google Cloud GKE[​](./index.md#google-cloud-gke "Direct link to Google Cloud GKE")

[Google Cloud GKE tutorial](../../../tutorials/google-cloud/index.md)

- Workload Identity Federation for access to Google Cloud APIs
- Standard (non-Autopilot) clusters
- Compute Engine persistent disk CSI driver, using the `standard-rwo` StorageClass
- Cloud DNS with ExternalDNS
- Google Cloud Load Balancing fronting the ingress controller
- Artifact Registry for mirrored images
- Cloud KMS for encryption and signing

### Red Hat OpenShift[​](./index.md#red-hat-openshift "Direct link to Red Hat OpenShift")

[Red Hat OpenShift tutorial](../../../tutorials/redhat-openshift/index.md)

- Installs into an existing cluster, with no cloud provisioning
- OperatorHub for the cert-manager and Prometheus operators
- OpenShift Routes for external access, in place of an ingress controller
- Security context constraints and the RBAC required for restricted environments
- Internal OpenShift image registry for mirrored images

### Alibaba Cloud ACK[​](./index.md#alibaba-cloud-ack "Direct link to Alibaba Cloud ACK")

[Alibaba Cloud ACK tutorial](../../../tutorials/alibaba/index.md)

> Alibaba Cloud support is in preview. Contact Kaleido support for object storage, or key encryption and signing integrations.

- RAM Roles for Service Accounts (RRSA), through the cluster OIDC provider
- Terway Container Network Interface (CNI) for VPC-native networking
- Alibaba Cloud Disk CSI driver, using an Enhanced SSD (ESSD) StorageClass
- Alibaba Cloud DNS with ExternalDNS
- NGINX ingress
- ApsaraDB RDS for PostgreSQL
- Container Registry (ACR) for mirrored images

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure [Networking](../networking/overview/index.md)
