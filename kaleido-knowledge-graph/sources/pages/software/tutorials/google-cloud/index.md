---
title: "GCP GKE"
source: https://docs.kaleido.io/software/tutorials/google-cloud
scraped_at: 2026-07-24T13:16:29.535Z
---

# GCP GKE

This document details how to deploy the software package on a standard (i.e. non-autopilot) Google Cloud GKE cluster.

**If you are installing the platform into an existing or self-managed GKE cluster, refer to the example setup as a guide for the infrastructure and IAM policies you must provision.**

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Tooling and access[​](./index.md#tooling-and-access "Direct link to Tooling and access")

- [Docker](https://docs.docker.com/engine/install/)
- [Helm (version 3)](https://helm.sh/docs/intro/install/)
- [yq](https://github.com/mikefarah/yq/#install)
- [gcloud CLI](https://cloud.google.com/sdk/gcloud)
- A valid company domain or subdomain
- Google Cloud principal access to the project you're working in

> **Note**: The Kaleido platform will prefix the provided subdomain with `kaleidoplatform`. Ensure that the total length of the subdomain does not exceed the maximum allowed length for a common name field in a certificate (64 bytes).

### Define your environment[​](./index.md#define-your-environment "Direct link to Define your environment")

Throughout this guide, you will need to refer to the GCP account you are within, the name of the cluster, the version of the Kaleido platform you wish to install, etc.

Set the following environment variables to define the environment you are creating your cluster within:

```
export CLUSTER_DOMAIN=<your domain or subdomain, e.g. platform.example.com>export GOOGLE_PROJECT_ID=<your Google project ID e.g. kaleido-platform-123456>export GCP_REGION=<the Google Cloud region the cluster runs within i.e. us-east4>export KALEIDO_VERSION=26.7.0-p14832
```

Various steps will refer to these environment variables.

---

## 1. Create GKE cluster[​](./index.md#1-create-gke-cluster "Direct link to 1. Create GKE cluster")

Either through the GCP Cloud Console, or through the `gcloud` command line, provision a standard GKE cluster. Once the cluster is provisioned, use the `gcloud` command line to login to the cluster on the command line.

### Standard CSI driver[​](./index.md#standard-csi-driver "Direct link to Standard CSI driver")

Google Cloud provides multiple options for managing storage on the cluster. By default, when the cluster is provisioned, the `standard-rwo` StorageClass should be created, this is suitable for use with the Kaleido platform. If you wish to use another storage provider, here is where you should install the specific CSI driver and create the StorageClass.

> **Note**: If you wish to use a specific StorageClass for just the Kaleido platform, and do not wish to mark it as the default cluster-wide, later when configuring the platform instance you are able to configure the default storage class to be used specifically by the Kaleido platform.
>
> **Note**: It is recommended to use a `StorageClass` backed by block storage due to the high-throughput IO requirements for blockchain nodes.

If the `standard-rwo` StorageClass is not available when the cluster has been provisioned, refer to [this guide](https://cloud.google.com/kubernetes-engine/docs/how-to/persistent-volumes/gce-pd-csi-driver) to install it onto the cluster. Also, configure your local environment to point to the intended driver with the below command:

```
export CLUSTER_CSI=standard-rwo
```

---

## 2. Install prerequisite services[​](./index.md#2-install-prerequisite-services "Direct link to 2. Install prerequisite services")

### DNS: ExternalDNS[​](./index.md#dns-externaldns "Direct link to DNS: ExternalDNS")

DNS is required to access your exposed services (Keycloak and Kaleido Platform) via TLS. DNS records will be automatically provisioned for `Ingresses` within your cluster using [External DNS](https://github.com/kubernetes-sigs/external-dns). This guide assumes that you are using a domain or subdomain that is registered within Google Cloud DNS, if your domain or subdomain is registered elsewhere, you'll either need to delegate the domain to Google Cloud DNS, or configure External DNS with the correct credentials to speak to your cloud provider.

These steps will create a namespace on the cluster dedicated for external DNS. To start with, create a Service Account for External DNS that has suitable access to be able to administer DNS records.

```
# Create the k8s namespace for external DNSkubectl create namespace external-dns# Create the SA in GCP to administer the recordsexport DNS_SERVICE_ACCOUNT_NAME="external-dns-sa"export DNS_SERVICE_ACCOUNT_EMAIL="${DNS_SERVICE_ACCOUNT_NAME}@${GOOGLE_PROJECT_ID}.iam.gserviceaccount.com"gcloud iam service-accounts create ${DNS_SERVICE_ACCOUNT_NAME} --display-name ${DNS_SERVICE_ACCOUNT_NAME}# Add the roles to the SA we just createdgcloud projects add-iam-policy-binding ${GOOGLE_PROJECT_ID} \  --member serviceAccount:${DNS_SERVICE_ACCOUNT_EMAIL} --role "roles/dns.admin"# Create a key for the SA and store it on the host machinegcloud iam service-accounts keys create /tmp/credentials-dns.json \  --iam-account ${DNS_SERVICE_ACCOUNT_EMAIL}# Create a secret on the cluster using the SA Keykubectl create secret generic "external-dns" --namespace external-dns \  --from-file=credentials.json=/tmp/credentials-dns.json
```

Download the [`external-dns-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/external-dns-values-199fe060b0c0d3e43f3060abcc051248.yaml) and then use the following command to apply the manifest to the cluster

```
cat ./external-dns-values.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | kubectl apply -f -
```

> **Note**: To verify that external DNS has been configured correctly, check the application logs. Additionally, when ingresses are created later, DNS records should automatically be provisioned.

### TLS: cert-manager[​](./index.md#tls-cert-manager "Direct link to TLS: cert-manager")

Using ACME DNS challenges, your cluster can request verified TLS certificates for your domain using [Let's Encrypt](https://letsencrypt.org/). [cert-manager](https://cert-manager.io/docs/) is the controller runtime which will use Google Cloud DNS to submit ACME challenges to Let's Encrypt, and provision your TLS certificates. Download the [`cert-manager-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-values-f69f29c051fef134575a1519971c40db.yaml) and [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-3d1544d625466e64a178ec53b633abd4.yaml) files for configuring your Cert-Manager installation.

Certificate manager also requires a service account with ability to administer DNS records, we will create another here:

```
# Create the SA in GCP to administer the recordsexport CERT_MANAGER_ACCOUNT_NAME="cert-manager-sa"export CERT_MANAGER_ACCOUNT_EMAIL="${CERT_MANAGER_ACCOUNT_NAME}@${GOOGLE_PROJECT_ID}.iam.gserviceaccount.com"gcloud iam service-accounts create ${CERT_MANAGER_ACCOUNT_NAME} --display-name ${CERT_MANAGER_ACCOUNT_NAME}# Add the roles to the SA we just createdgcloud projects add-iam-policy-binding ${GOOGLE_PROJECT_ID} \  --member serviceAccount:${CERT_MANAGER_ACCOUNT_EMAIL} --role "roles/dns.admin"# Create a key for the SA and store it on the host machinegcloud iam service-accounts keys create /tmp/credentials-cm.json \  --iam-account ${CERT_MANAGER_ACCOUNT_EMAIL}
```

Now deploy cert-manager to the cluster using the service account you just created.

```
helm repo add jetstack https://charts.jetstack.io || truecat cert-manager-values.yaml \  | sed -e 's|@CERT_MANAGER_SA_EMAIL@|'$CERT_MANAGER_ACCOUNT_EMAIL'|g' \  | helm upgrade -i cert-manager -n cert-manager --version 1.18.2 --create-namespace=true jetstack/cert-manager --set installCRDs=true -f -kubectl create secret generic "clouddns-dns01-solver-svc-acct" --namespace cert-manager \  --from-file=credentials.json=/tmp/credentials-cm.json
```

Once cert-manager is installed, you can then create ClusterIssuers and default certificates:

```
cat issuers.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' -e 's|@PROJECT_ID@|'$GOOGLE_PROJECT_ID'|g' \  | kubectl apply -f -
```

### Ingress: NGINX[​](./index.md#ingress-nginx "Direct link to Ingress: NGINX")

Now that you can have DNS records and TLS certificates automatically provisioned, your cluster is ready to expose services via [Kubernetes ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/). Download the [`ingress-nginx-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/ingress-nginx-values-258770f94228929156f04ce4c3ff580e.yaml) for the public-facing configuration.

> **Note**: The NGINX controller used here is suitable for the Kaleido platform but is not required. Alternative ingress controllers may be used in place of NGINX here, however you will need to make sure the platform instance created later is correctly configured to point to your ingressClass.

The following installs the [Ingress NGINX controller](https://kubernetes.github.io/ingress-nginx/) which is then fronted by a GCP load balancer.

```
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginxhelm upgrade -i ingress-nginx -n kube-system ingress-nginx/ingress-nginx \  --version 4.11.5 \  -f ingress-nginx-values.yaml
```

### Database: PostgreSQL[​](./index.md#database-postgresql "Direct link to Database: PostgreSQL")

For development purposes, you can use a simple PostgreSQL helm chart to create a database server, with admin credentials in a secret that the Kaleido platform can use to create database instances and run migrations.

> **Note**: this configuration for PostgreSQL is an example and is not to be considered as a production-ready configuration. If installing PostgreSQL from helm you should regenerate these admin credentials and review the scaling configuration you are using.

```
PSQL_ADMIN_PASSWORD="Kal3idoplatform"helm upgrade --install -n default \  --set "global.postgresql.auth.postgresPassword=$PSQL_ADMIN_PASSWORD" \  --set "tls.enabled=true" \  --set "tls.autoGenerated=true" \  postgresql oci://registry-1.docker.io/bitnamicharts/postgresql --version 16.7.27kubectl create secret generic -n default postgres-admin \  --from-literal="username=postgres" \  --from-literal="password=$PSQL_ADMIN_PASSWORD"
```

### Identity server: Keycloak[​](./index.md#identity-server-keycloak "Direct link to Identity server: Keycloak")

> **Note**: This is a development-grade installation of Keycloak and is **not** intended for use outside of development. Migration of identity provider after installation and integration into the platform is a significant task.

The platform needs an Open ID Connect (OIDC) compliant identity & access management server to be integrated and establish the identity of users on the platform.

For development purpose, you can download the [`keycloak.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/keycloak-2298dbf57b635eaece7bd957c4260c4b.yaml) file for configuring your Keycloak installation. The installation includes running the server, and also running a job that will configure the server with:

- An `admin` user to be able to administer the Keycloak instance
- See the `keycloak-admin` secret
- A `kaleido-admin` user that can log into the Kaleido console, and will become administrator
- See the `keycloak-kaleido-admin` secret
- An OAuth client for the Kaleido platform to use to authenticate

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

Log in to GCP Artifact Registry:

```
gcloud auth configure-docker ${GCP_REGION}-docker.pkg.devexport TARGET_REGISTRY="${GCP_REGION}-docker.pkg.dev/${GCP_PROJECT}/kaleido"
```

Proceed to [Software access](../../administration/accessing-software/index.md) to mirror the platform images, then [Installation](../../administration/installation/overview/index.md) to deploy the platform.
