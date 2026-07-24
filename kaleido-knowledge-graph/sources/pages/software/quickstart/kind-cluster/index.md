---
title: "Setup"
source: https://docs.kaleido.io/software/quickstart/kind-cluster
scraped_at: 2026-07-24T13:16:28.221Z
---

# Setup

## Create a KinD cluster[​](./index.md#create-a-kind-cluster "Direct link to Create a KinD cluster")

Create a single-node Kubernetes cluster using KinD (Kubernetes in Docker).

1. Download [kind-config.yaml](../../../../assets/docs.kaleido.io/software/assets/files/kind-config-0a733a44d3a71bb73f9bcbd07f2c75b6.yaml)
2. Create the cluster:

```
kind create cluster --config kind-config.yaml --name kaleidoplatform
```
3. Verify the cluster node is ready

```
kubectl get nodes
```

Expected output:

```
NAME                              STATUS   ROLES           AGE   VERSIONkaleidoplatform-control-plane   Ready    control-plane   1m    v1.33.0
```
4. Create platform namespace and set as default

```
kubectl create namespace platformkubectl config set-context --current --namespace=platform
```

Verify the default namespace:

```
kubectl config view --minify | grep namespace:
```

Expected output:

```
namespace: platform
```
5. Connect the Docker registry to the KinD network

The KinD cluster nodes need to reach the local registry by container name. Connect the registry to the KinD network:

```
docker network connect kind kaleido-reg
```

Verify the connection:

```
docker inspect kaleido-reg -f '{{json .NetworkSettings.Networks}}' | grep -q '"kind"' && echo "Registry connected to KinD network"
```

Expected output:

```
Registry connected to KinD network
```

---

## Install prerequisites[​](./index.md#install-prerequisites "Direct link to Install prerequisites")

Install PostgreSQL, HAProxy ingress, cert-manager, and Keycloak using the `quickstart-prerequisites` Helm chart.

```
export KALEIDO_VERSION=26.7.0-p14832helm install prerequisites \  oci://kaleidoio.jfrog.io/platform/platform-quickstart-prerequisites-helm \  --version $KALEIDO_VERSION
```

The installation includes:

- **PostgreSQL** - Platform database with TLS enabled
- **HAProxy Ingress Controller** - External access controller configured for KinD
- **cert-manager** - TLS certificate management with self-signed CA issuers
- **Keycloak** - Identity and access management with pre-configured realm and client

Wait for all jobs to complete (this takes 3-5 minutes):

```
kubectl wait --for=condition=complete --timeout=600s job -l app.kubernetes.io/instance=prerequisites
```

Expected output:

```
job.batch/quickstart-prerequisites-cert-manager-install condition metjob.batch/quickstart-prerequisites-keycloak-setup condition metjob.batch/quickstart-prerequisites-haproxy-ingress-install condition metjob.batch/quickstart-prerequisites-postgresql-install condition met
```

Confirm the `keycloak` and `postgres` pods are running:

```
kubectl get pods
```

Expected output:

```
NAME                                                     READY   STATUS      RESTARTS   AGEkeycloak-0                                               1/1     Running     0          2m15spostgresql-0                                             1/1     Running     0          67squickstart-prerequisites-cert-manager-install-nkg7r      0/1     Completed   0          2m15squickstart-prerequisites-keycloak-setup-cnkk6            0/1     Completed   0          2m15squickstart-prerequisites-haproxy-ingress-install-hptmb   0/1     Completed   0          2m15squickstart-prerequisites-postgresql-install-z4mwl        0/1     Completed   0          2m15s
```

---

### Metrics[​](./index.md#metrics "Direct link to Metrics")

Use the `quickstart-prerequisites` Helm chart to install the Prometheus Operator with it's CRDs and a Prometheus instance.

```
helm upgrade -i prerequisites \  oci://kaleidoio.jfrog.io/platform/platform-quickstart-prerequisites-helm \  --version $KALEIDO_VERSION \  --set prometheus.enabled=true \  --set metricsServer.enabled=true
```

Expected output:

```
...platform-quickstart-prerequisites-prometheus-crds-install   Complete   1/1           10s        2mplatform-quickstart-prerequisites-prometheus-install        Complete   1/1           98s        2mplatform-quickstart-prerequisites-metrics-server-install    Complete   1/1           43s        2m
```

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

The local Kubernetes cluster and prerequisites are ready.

**[Continue to install platform →](../platform-installation/index.md)**

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

Having issues? See [Troubleshooting - KinD cluster creation](../troubleshooting/index.md#kind-cluster-creation) or [Troubleshooting - prerequisites installation](../troubleshooting/index.md#prerequisites-installation).
