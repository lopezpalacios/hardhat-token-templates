---
title: "Alibaba Cloud ACK"
source: https://docs.kaleido.io/software/tutorials/alibaba
scraped_at: 2026-07-24T13:16:29.016Z
---

# Alibaba Cloud ACK

> Alibaba Cloud support is in-preview. Contact support if you require cloud integrations with object storage, and/or key encryption and signing for Alibaba.

This document details how to deploy the software package on an Alibaba Cloud Container Service for Kubernetes (ACK) cluster.

**If you are installing the platform into an existing or self-managed ACK cluster, refer to the example setup as a guide for the infrastructure and IAM policies you must provision.**

The example setup provides you with the following:

- ACK cluster (ingress, storage, DNS, and TLS included)
- ApsaraDB RDS for PostgreSQL instance
- Keycloak identity server

> **Note**: all the provided configurations (ACK, RDS, Keycloak, etc.) are examples and are not to be considered production-ready configurations. Consult your platform engineering team(s) to ensure the underlying infrastructure meets your organization's performance, security, and compliance standards.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Tooling and access[​](./index.md#tooling-and-access "Direct link to Tooling and access")

- [Alibaba Cloud CLI (aliyun)](https://www.alibabacloud.com/help/en/cli/)
- [Docker](https://docs.docker.com/engine/install/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Helm (version 3)](https://helm.sh/docs/intro/install/)
- [yq](https://github.com/mikefarah/yq/#install)
- An Alibaba Cloud account with appropriate RAM permissions
- A valid company domain or subdomain

> **Note**: The Alibaba Cloud RAM user or role you are using must have sufficient privileges across the Alibaba Cloud account to create and manage ACK clusters, RDS instances, OSS buckets, and RAM policies.

### Define your environment[​](./index.md#define-your-environment "Direct link to Define your environment")

Throughout this guide, you will need to refer to the Alibaba Cloud account you are within, the name of the cluster, the version of the Kaleido platform you wish to install, etc.

Set the following environment variables to define the environment you are creating your cluster within:

```
# set this to the region where your Alibaba ACK environment will be deployedexport ALIBABA_REGION=cn-hangzhou# set your Alibaba Cloud credentialsexport ALIBABA_ACCESS_KEY_ID=export ALIBABA_ACCESS_KEY_SECRET=export CLUSTER_NAME=my-clusterexport CLUSTER_DOMAIN=my-cluster.myparent.mycompany.comexport KALEIDO_VERSION=26.7.0-p14832
```

Various steps will refer to these environment variables.

---

## 1. Create ACK cluster[​](./index.md#1-create-ack-cluster "Direct link to 1. Create ACK cluster")

Either through the Alibaba Cloud Console, the `aliyun` command line, or using Terraform, provision a [*managed* (or dedicated) ACK cluster](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/product-overview). Ensure that the [Terway CNI](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/work-with-terway) is enabled for VPC-native networking, and that the [OIDC RRSA](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/use-rrsa-to-authorize-pods-to-access-different-cloud-services) capabilities are enabled.

Once the cluster is provisioned, use the `aliyun` command line to configure access to the cluster.

### Cluster access[​](./index.md#cluster-access "Direct link to Cluster access")

Once your cluster is ready, configure kubectl access using the Alibaba Cloud CLI:

```
# Configure kubectl to access your ACK clusteraliyun cs GET /k8s/${CLUSTER_ID}/user_config | jq -r '.config' > ~/.kube/ack-config# Set KUBECONFIG or merge into your existing configexport KUBECONFIG=~/.kube/ack-config# Verify accesskubectl config current-contextkubectl get pods -n kube-system
```

Alternatively, you can download the kubeconfig file from the Alibaba Cloud Console under Container Service > Clusters > Connection Information.

### Disk CSI driver[​](./index.md#disk-csi-driver "Direct link to Disk CSI driver")

Now that you can access the cluster, you must configure a storage driver for the prerequisite and Kaleido platform services to leverage. ACK provides the [Alibaba Cloud Disk CSI driver](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/disk-volume-overview-3/) which should be installed by default on most ACK clusters.

> **Note**: If you wish to use a specific StorageClass for just the Kaleido platform, and do not wish to mark it as the default cluster-wide, later when configuring the platform instance you are able to configure the default storage class to be used specifically by the Kaleido platform.
>
> **Note**: It is recommended to use a StorageClass backed by SSDs due to the high-throughput IO requirements for blockchain nodes.

Verify that the CSI driver is installed and create a suitable StorageClass:

```
# Verify CSI driver is installedkubectl get pods -n kube-system | grep csi# Download the StorageClass manifest# Apply the StorageClasskubectl apply -f storageclass-alicloud-disk.yaml# Optionally set it as defaultkubectl patch storageclass alicloud-essd \  -p '{ "metadata": { "annotations": { "storageclass.kubernetes.io/is-default-class": "true" }}}'export CLUSTER_CSI=alicloud-disk-ssd
```

> **Note**: for cost effectiveness, the performance level of the disks is set to `PL0`. Depending on your use case / environment requirements, tune this parameter accordingly as needed. The provided `StorageClass` is a reference primarily.

---

## 2. Install prerequisite services[​](./index.md#2-install-prerequisite-services "Direct link to 2. Install prerequisite services")

### DNS: ExternalDNS[​](./index.md#dns-externaldns "Direct link to DNS: ExternalDNS")

DNS is required to access your exposed services (Keycloak and Kaleido Platform) via TLS. DNS records will be automatically provisioned for `Ingresses` within your cluster using [External DNS](https://github.com/kubernetes-sigs/external-dns).

This guide assumes you are using Alibaba Cloud DNS. If your domain is registered elsewhere, you will need to either delegate the domain to Alibaba Cloud DNS or configure External DNS with appropriate credentials for your DNS provider.

We recommend reviewing the [ACK Guide for ExternalDNS](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/use-externaldns-to-configure-external-dns-servers) and creating the RAM role for your instances to allow for a credential-less installation of ExternalDNS.

Then download [`external-dns-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/external-dns-values-16422837d8084534f8ec57e17502a613.yaml) and then use Helm to install External DNS:

```
helm repo add external-dns https://kubernetes-sigs.github.io/external-dns/ || truecat external-dns-values.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | helm upgrade -i external-dns -n external-dns external-dns/external-dns --version 1.19.0 --create-namespace -f -
```

### Validate DNS[​](./index.md#validate-dns "Direct link to Validate DNS")

Create a test record to validate that External DNS is working correctly. Once DNS is configured, you should be able to resolve the following:

```
dig -t TXT _cluster_confirmation.$CLUSTER_DOMAIN
```

Do not proceed with the following steps until you have confirmed DNS is working.

### TLS: cert-manager[​](./index.md#tls-cert-manager "Direct link to TLS: cert-manager")

The Kaleido platform requires cert-manager primarily for internal mTLS certificates which secure the service-to-service communications of the various components within the platform. Additionally, the Kaleido platform strongly prefers to have a wildcard domain and TLS certificate for its `Ingress` configuration in order to allow for dynamic provisioning of accounts and service hostnames. This reference installation configures cert-manager to support both internal mTLS, and an external TLS certificate your platform instance(s)' `Ingress`.

Using ACME DNS challenges, your cluster can request verified TLS certificates for your domain using [Let's Encrypt](https://letsencrypt.org/). [cert-manager](https://cert-manager.io/docs/) is a controller runtime which will use Alibaba Cloud DNS to submit ACME challenges for the DNS01 solver to Let's Encrypt, and provision your TLS certificates.

> **Note**: Alibaba Cloud DNS for DNS01 solvers is not directly support by cert-manager in terms of its in-tree providers, but using [cert-manager-alidns-webhook](https://github.com/DEVmachine-fr/cert-manager-alidns-webhook) this can be configured allowing for wildcard certificates.

Download the [`cert-manager-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-values-90c7070d47368ee0f0c70affc8782b2f.yaml), [`cert-manager-alidns-webhook-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-alidns-webhook-values-5353438a2bcae1090e478b8f1bdde84d.yaml), and [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-86146cc918f8be57399fd55228f8a4fe.yaml) files for configuring your cert-manager installation.

Now use Helm to install cert-manager:

```
helm repo add jetstack https://charts.jetstack.io || truehelm upgrade -i cert-manager -n cert-manager --version 1.18.2 --create-namespace=true \  jetstack/cert-manager -f cert-manager-values.yamlcat issuers.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | kubectl apply -f -helm repo add cert-manager-alidns-webhook https://devmachine-fr.github.io/cert-manager-alidns-webhook || truecat cert-manager-alidns-webhook-values.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' | \  helm upgrade -i alidns-webhook cert-manager-alidns-webhook/alidns-webhook -n cert-manager -f -
```

Once cert-manager is installed, you can then create cluster-wide issuers and default certificates:

```
cat issuers.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' -e 's|@ALIBABA_REGION@|'$ALIBABA_REGION'|g' \  | kubectl apply -f -
```

### Ingress: NGINX[​](./index.md#ingress-nginx "Direct link to Ingress: NGINX")

See the official [Alibaba Cloud NGINX Ingress Management](https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/nginx-ingress-management) guide for how to install NGINX Ingress in your ACK cluster.

### Database: PostgreSQL[​](./index.md#database-postgresql "Direct link to Database: PostgreSQL")

Kaleido recommends using ApsaraDB RDS for managing PostgreSQL within Alibaba Cloud.

Create an ApsaraDB RDS for PostgreSQL instance through the Alibaba Cloud Console or using Terraform. The instance should be accessible from your ACK cluster (ensure security groups and VPC networking are configured correctly), have an "account" (i.e. user) with `CREATEDB` privileges, and TLS is enabled underneath the `Cloud Certificate > Configuration` section.

Once created, create a secret with the database credentials:

```
# Set these to your RDS instance detailsexport RDS_HOST=<your-rds-instance-endpoint>export RDS_PORT=5432export RDS_USERNAME=<your-admin-username>export RDS_PASSWORD=<your-admin-password>kubectl create secret generic postgres-admin -n default \  --from-literal="host=${RDS_HOST}" \  --from-literal="port=${RDS_PORT}" \  --from-literal="username=${RDS_USERNAME}" \  --from-literal="password=${RDS_PASSWORD}"
```

This secret will be used when configuring the Kaleido platform instance.

### Identity server: Keycloak[​](./index.md#identity-server-keycloak "Direct link to Identity server: Keycloak")

> **Note**: This is a development-grade installation of Keycloak and is **not** intended for use outside of development. Migration of identity provider after installation and integration into the platform is a significant task.

The platform needs an Open ID Connect (OIDC) compliant identity & access management server to be integrated and establish the identity of users on the platform.

Download the [`keycloak.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/keycloak-02375e9a49b3fe8eb70a95487f1c36f2.yaml) file for configuring your Keycloak installation. The installation includes running the server, and also running a job that will configure the server with:

- An `admin` user to be able to administer the Keycloak instance
- See the `keycloak-admin` secret
- A `kaleido-admin` user that can log into the Kaleido console, and will become administrator
- See the `keycloak-kaleido-admin` secret
- An OAuth client for the Kaleido platform to use to authenticate

The server is then exposed via `Ingress` with the DNS and TLS automation configured in earlier steps:

```
cat keycloak.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | kubectl apply -f -
```

Once the Keycloak pods are ready, you will be able to access Keycloak via your browser. You can test connectivity with the following:

```
curl https://keycloak.$CLUSTER_DOMAIN
```

### Metrics: Prometheus[​](./index.md#metrics-prometheus "Direct link to Metrics: Prometheus")

Prometheus integrations are configured by various components of the system, using the `ServiceMonitor` custom resource provided by the operator.

The [Prometheus operator](https://github.com/prometheus-operator/prometheus-operator) is installed as follows:

```
curl -sL https://github.com/prometheus-operator/prometheus-operator/releases/latest/download/bundle.yaml | \  sed 's/namespace: default/namespace: kube-system/g' | kubectl create -f -
```

> **Note**: the above only installs the operator and its CRDs. It does not install an actual Prometheus server. If you wish to create a Prometheus server and visualize its metrics via something like Grafana, see the [kube-prometheus-stack](https://github.com/prometheus-community/helm-charts/tree/main/charts/kube-prometheus-stack).

---

## 3. Next steps: Mirror Kaleido images[​](./index.md#3-next-steps-mirror-kaleido-images "Direct link to 3. Next steps: Mirror Kaleido images")

Log in to Alibaba Cloud Container Registry (ACR):

```
export ACR_REGION=${ALIBABA_REGION}export ACR_NAMESPACE=kaleido-platformexport ACR_REGISTRY=registry.${ACR_REGION}.aliyuncs.comdocker login --username=${ALIBABA_ACCESS_KEY_ID} --password=${ALIBABA_ACCESS_KEY_SECRET} ${ACR_REGISTRY}export TARGET_REGISTRY="${ACR_REGISTRY}/${ACR_NAMESPACE}"
```

Proceed to [Software access](../../administration/accessing-software/index.md) to mirror the platform images, then [Installation](../../administration/installation/overview/index.md) to deploy the platform.
