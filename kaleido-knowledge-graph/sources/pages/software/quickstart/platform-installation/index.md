---
title: "Install the platform"
source: https://docs.kaleido.io/software/quickstart/platform-installation
scraped_at: 2026-07-24T13:16:28.759Z
---

# Install the platform

1. **CRDs** (Custom Resource Definitions) - Extend Kubernetes with Kaleido-specific resources
2. **Operator** - Manages the lifecycle of platform components. It watches for the Instance CR, amongst other CRD's, to deploy the Kaleido Platform services
3. **Instance** - CR responsible for defining the Kaleido Platform configuration

## Install platform CRDs[​](./index.md#install-platform-crds "Direct link to Install platform CRDs")

```
export KALEIDO_VERSION=26.7.0-p14832helm upgrade --install kaleido-platform-crds \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version $KALEIDO_VERSION \  --wait
```

Check that Kaleido CRDs are registered:

```
kubectl get crds | grep kaleido
```

Expected: Multiple CRDs with `platform.kaleido.io` domain.

## Install the operator[​](./index.md#install-the-operator "Direct link to Install the operator")

Download [kaleido-values.yaml](../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-de403c91f660bc871567373099676e8d.yaml) and install the operator:

```
export KALEIDO_VERSION=26.7.0-p14832helm upgrade --install kaleido-operator \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version $KALEIDO_VERSION \  --values ./kaleido-values.yaml
```

Wait for operator to be ready:

```
kubectl wait --for=condition=ready pod -l control-plane=controller-manager --timeout=120s
```

Expected output:

```
pod/kld-kaleido-platform-operator-xxxxx-xxxxx condition met
```

## Create platform instance[​](./index.md#create-platform-instance "Direct link to Create platform instance")

Download [kaleidoplatform.yaml](../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-e8842d02a4592467c5d223754128bde2.yaml) and apply:

```
kubectl apply -f kaleidoplatform.yaml
```

**What happens now:**

The operator detects the new Instance resource and begins deploying platform components.

### Monitor instance deployment[​](./index.md#monitor-instance-deployment "Direct link to Monitor instance deployment")

Watch pods being created:

```
kubectl get pods -l kaleido/instance-name=kaleidoplatform -w
```

Wait for all to show Running:

```
NAME                                       READY   STATUS    AGEkaleidoplatform-am-xxxxxxxxxx-xxxxx        1/1     Running   5mkaleidoplatform-apigw-xxxxxxxx-xxxxx       1/1     Running   5mkaleidoplatform-sm-xxxxxxxxxx-xxxxx        1/1     Running   5mkaleidoplatform-ui-xxxxxxxxxx-xxxxx        1/1     Running   5mkaleidoplatform-nats-0                     2/2     Running   5m
```

Wait for the instance to be ready:

```
kubectl wait --for=condition=ready instance kaleidoplatform --timeout=240s
```

Expected output:

```
instance.platform.kaleido.io/kaleidoplatform condition met
```

Check Ingress Created

```
kubectl get ingress
```

Expected output:

```
NAME              CLASS   HOSTS                             ADDRESS     PORTS     AGEkaleidoplatform   nginx   kaleido.127.0.0.1.nip.io,...      localhost   80, 443   5mkeycloak          nginx   keycloak.127.0.0.1.nip.io         localhost   80, 443   15m
```

---

## Access the platform[​](./index.md#access-the-platform "Direct link to Access the platform")

**Platform UI:** [\[https://account1.kaleido.127.0.0.1.nip.io\](https://account1.kaleido.127.0.0.1.nip.io/)](https://account1.kaleido.127.0.0.1.nip.io/ui/home)

**Username:** `admin` **Password:** `admin`

> Accept the browser certificate warning when prompted (expected with self-signed certificates).

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

![Platform documentation](../../../../assets/docs.kaleido.io/software/images/using-kaleido.svg)

## Platform documentation

Learn how to use the Kaleido Platform to create environments, deploy services, and manage blockchain networks.

[Learn More](../../../platform/index.md)

![Administration](../../../../assets/docs.kaleido.io/software/images/advanced-setup.svg)

## Administration

Deploy Kaleido Platform to production environments on AWS, Azure, Google Cloud, Red Hat OpenShift, or Alibaba Cloud with enterprise-grade security and monitoring.

[Learn More](../../administration/overview/index.md)

---

## Platform metrics[​](./index.md#platform-metrics "Direct link to Platform metrics")

If the Prometheus Operator and the Prometheus instance are installed on the Kind cluster, install the `platform-monitoring-helm` helm chart.

```
helm upgrade --install kaleido-monitoring \  oci://kaleidoio.jfrog.io/platform/platform-monitoring-helm \  --version $KALEIDO_VERSION \  --set serviceAccount.name=kaleido-operator-platform-operator-helm-controller-manager
```

Add the `prometheus` option to the `kaleido-values.yaml` file and upgrade the platform operator helm chart.

```
operator:  configYaml: |    defaultRegistry: @IMAGE_REGISTRY@    defaultPullPolicy: IfNotPresent    enabledOptions:      - assetplatform      - nodebank      - networkpolicies      - prometheus
```

Update the `kaleidoplatform.yaml` file to enable metrics.

```
metrics:  enabled: true  cardinality: High
```

Example output after creating a Besu Node and EVM Gateway service:

```
kubectl get servicemonitorNAME                                                           AGEkaleido-monitoring-platform-monitoring-helm-operator-metrics   5mkaleidoplatform                                                5mr-1bnu58wwq5-egr-metrics                                       5m
```

```
kubectl get podmonitorNAME            AGEnm-bmjb3lao5i   5m
```

Apply a network policy to allow Prometheus to scrape the metric endpoints.

```
apiVersion: networking.k8s.io/v1kind: NetworkPolicymetadata:  name: allow-prometheus-scrape  namespace: platformspec:  podSelector: {}  policyTypes:    - Ingress  ingress:    - from:        - podSelector:            matchLabels:              app.kubernetes.io/name: prometheus
```

Verify all scrape targets are healthy in Prometheus:

```
kubectl port-forward prometheus-prom-0 9090:9090
```

Go to -> [http://localhost:9090/targets](http://localhost:9090/targets)

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

Having issues? See [Troubleshooting - platform installation](../troubleshooting/index.md#platform-installation).
