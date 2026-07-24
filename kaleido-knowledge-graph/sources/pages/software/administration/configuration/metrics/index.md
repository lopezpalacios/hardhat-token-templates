---
title: "Metrics"
source: https://docs.kaleido.io/software/administration/configuration/metrics
scraped_at: 2026-07-24T12:51:32.243Z
---

# Metrics

Kaleido platform services expose Prometheus-formatted metrics for monitoring by default. Workloads publish them on `/metrics` (port `5100`) or `/metrics/sidecar` (port `6000`), depending on the component.

The platform operator simplifies metrics ingestion for those already running the Prometheus Operator in their observability stack and is compatible with OpenTelemetry Collectors and DataDog.

## Prometheus Operator Metrics Ingestion[​](./index.md#prometheus-operator-metrics-ingestion "Direct link to Prometheus Operator Metrics Ingestion")

### Prerequisites for a Prometheus Operator Setup[​](./index.md#prerequisites-for-a-prometheus-operator-setup "Direct link to Prerequisites for a Prometheus Operator Setup")

- Prometheus Operator installed along with its CRDs (covered in Phase 1 infrastructure setup)
- Prometheus Server configured to select your Pod and Service Monitors
- Platform operator with the `prometheus` option enabled

---

### Prometheus[​](./index.md#prometheus "Direct link to Prometheus")

Before enabling the `prometheus` operator option, confirm the cluster has the Prometheus Operator CustomResourceDefinitions for **[`ServiceMonitor`](https://prometheus-operator.dev/docs/getting-started/design/#servicemonitor)** and **[`PodMonitor`](https://prometheus-operator.dev/docs/getting-started/design/#podmonitor)** installed.

```
kubectl get crd servicemonitors.monitoring.coreos.comkubectl get crd podmonitors.monitoring.coreos.com
```

Enabling the `prometheus` option instructs the platform operator to create a `ServiceMonitor` for each platform component so Prometheus discovers scrape targets.

Update the `kaleido-values.yaml` file with the prometheus option and upgrade the helm chart to turn on the feature.

```
operator:  configYaml: |    defaultRegistry: @IMAGE_REGISTRY@    defaultPullPolicy: IfNotPresent    enabledOptions:      - assetplatform      - nodebank      - prometheus
```

```
export NAMESPACE=default  # or your custom namespacehelm upgrade kld -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version $NEW_KALEIDO_VERSION \  --values ./kaleido-values.yaml \  --wait
```

Install the platform-monitoring Helm chart. It creates a Service, a ServiceMonitor, and RBAC so the cluster can scrape platform-operator metrics and the platform operator can create additional ServiceMonitors.

Provide the service account name as a value when installing the chart.

```
SERVICEACCOUNT_NAME=$(kubectl get sa -l app.kubernetes.io/name=platform-operator-helm -o custom-columns=NAME:.metadata.name --no-headers)
```

```
helm upgrade --install kaleido-monitoring \  oci://kaleidoio.jfrog.io/platform/platform-monitoring-helm \  --version $KALEIDO_VERSION \  --set serviceAccount.name=$SERVICEACCOUNT_NAME  --wait
```

View created ServiceMonitors:

```
kubectl get servicemonitors -l kaleido/instance-name=kaleidoplatform
```

Expected output:

```
NAME                                                           AGEkaleido-platform-monitoring-helm-operator-metrics             10mkaleidoplatform                                               10m
```

Set `metrics.enabled` to `true` on the instance spec. The operator then creates a **`PodMonitor`** for each Besu network.

```
kubectl get podmonitorNAME            AGEnm-bmjb3lao5i   2m
```

### Besu: `metrics.cardinality`[​](./index.md#besu-metricscardinality "Direct link to besu-metricscardinality")

Set the `metrics.cardinality` field to `High`, `Medium`, or `Low` based on which metrics you want to scrape. The platform operator defaults to `Low` and sets each **`PodMonitor`** to exclude higher cardinality metrics when set to `Medium`, or `Low`.

| Cardinality | Metric names and patterns kept on Besu node (`/metrics`) |
| --- | --- |
| **Low** | `process_release`, `ethereum_blockchain_height`, `ethereum_best_known_block_number`, `besu_blockchain_chain_head_timestamp`, `besu_synchronizer_in_sync`, `besu_peers_connected_total`, `besu_peers_disconnected_total`, `ethereum_peer_count` |
| **Medium** | All **Low** metrics, plus: `besu_blockchain_chain_head_transaction_count`, `besu_transaction_pool_transactions`, `besu_transaction_pool_transactions_removed_total`, `besu_transaction_pool_transactions_added_total`, `process_cpu_seconds_total`, `ethereum_peer_limit`, `besu_blockchain_difficulty_total` |
| **High** | All **Medium** metrics, plus: `besu_transaction_pool_rejected_total`, `besu_transaction_pool_messages_expired_total`, `besu_transaction_pool_remote_transactions_already_seen_created`, `besu_rpc_subscription_subscribe_total`, `besu_rpc_request_time_count`, `besu_rpc_active_ws_connection_count`, `guava_cache_(.*)`, `jvm_memory_(.*)`, `jvm_gc_(.*)`, `jvm_threads_(.*)`, `jvm_runtime_info`, `jvm_buffer_(.*)` |

---

## OpenTelemetry Operator, Target Allocator, and Collector[​](./index.md#opentelemetry-operator-target-allocator-and-collector "Direct link to OpenTelemetry Operator, Target Allocator, and Collector")

OpenTelemetry integrates with Prometheus Operator **`ServiceMonitor`** and **`PodMonitor`** CRDs to collect, process, and forward metrics to backends other than Prometheus.

Use the [**OpenTelemetry Operator**](https://opentelemetry.io/docs/kubernetes/operator/) with an **OpenTelemetry Collector** and [**Target Allocator**](https://github.com/open-telemetry/opentelemetry-operator/tree/main/cmd/otel-allocator) to discover the same targets and export metrics to your observability [backends](https://opentelemetry.io/docs/collector/components/exporter/).

The Target Allocator discovers the ServiceMonitors and PodMonitors created by the platform operator to define the OpenTelemetry Collector's scrape config.

Example configuration for enabling the Target Allocator on an OpenTelemetry Collector CR:

```
targetAllocator:    enabled: true    serviceAccount: otel-ta    prometheusCR:      enabled: true      podMonitorSelector: {}      serviceMonitorSelector: {}
```

---

## Datadog: Autodiscovery with pod annotations[​](./index.md#datadog-autodiscovery-with-pod-annotations "Direct link to Datadog: Autodiscovery with pod annotations")

Prometheus-formatted metrics work with many backends, including Datadog.

Configure the Datadog Agent to scrape those endpoints by setting **`spec.podAnnotations`** on the **`Instance`** CR. The operator copies those annotations onto **every** pod it creates for the instance. Use [Datadog OpenMetrics](https://docs.datadoghq.com/integrations/openmetrics/) autodiscovery keys (`ad.datadoghq.com/<container>.checks`), and match the **container name** and **port** that serve `/metrics` for each workload.

The example below adds checks for Besu, the EVM Gateway, and the platform API Gateway.

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  ...  ...  podAnnotations:    # Besu     ad.datadoghq.com/sidecar.checks: |      {        "openmetrics": {          "init_config": {},          "instances": [            {              "openmetrics_endpoint": "http://%%host%%:6000/metrics/sidecar",              "namespace": "kaleido.besu",              "min_collection_interval": 15,              "metrics": [                "jsonrpc_block_height_difference",                "jsonrpc_besu_is_validator",                "kld_runtime_.*"              ]            }          ]        }      }    # Besu    ad.datadoghq.com/besu.checks: |      {        "openmetrics": {          "init_config": {},          "instances": [            {              "openmetrics_endpoint": "http://%%host%%:6060/metrics",              "namespace": "kaleido.besu",              "min_collection_interval": 15,              "metrics": [                "process_release",                "ethereum_blockchain_height",                "ethereum_best_known_block_number",                "besu_blockchain_chain_head_timestamp",                "besu_synchronizer_in_sync",                "besu_peers_connected_total",                "besu_peers_disconnected_total",                "ethereum_peer_count"              ]            }          ]        }      }    # EVM Gateway     ad.datadoghq.com/node-gateway.checks: |      {        "openmetrics": {          "init_config": {},          "instances": [            {              "openmetrics_endpoint": "http://%%host%%:6000/metrics",              "namespace": "kaleido.evmgateway",              "min_collection_interval": 30,              "metrics": [                "kld_be_healthy_counter",                "kld_fe_closed_connections",                "kld_fe_current_connections",                "kld_fe_total_connections",                "promhttp_metric_handler_requests_in_flight",                "promhttp_metric_handler_requests_total"              ]            }          ]        }      }    # API Gateway — annotation key must match the pod container name (e.g. kaleidoplatform-apigw); INSTANCE_NAME-apigw    ad.datadoghq.com/kaleidoplatform-apigw.checks: |      {        "openmetrics": {          "init_config": {},          "instances": [            {              "openmetrics_endpoint": "http://%%host%%:5100/metrics",              "namespace": "kaleido.apigw",              "min_collection_interval": 30,              "metrics": [                "kld_http_requests_total",                "kld_http_request_duration_seconds.*",                "kld_resty_http_responses_total",                "kld_resty_http_response_time_seconds.*",                "kld_resty_network_errors_total",                "process_cpu_seconds_total",                "process_resident_memory_bytes",                "go_goroutines",                "go_memstats_alloc_bytes",                "promhttp_metric_handler_requests_in_flight",                "promhttp_metric_handler_requests_total"              ]            }          ]        }      }
```

---

### Besu: PromQL alerts[​](./index.md#besu-promql-alerts "Direct link to Besu: PromQL alerts")

The queries below assume **low** cardinality metrics are enabled.

| Health Check | Example expression |
| --- | --- |
| Node reports out of sync | `besu_synchronizer_in_sync == 0` |
| No connected peers | `ethereum_peer_count == 0` |
| Local head far behind best known | `(ethereum_best_known_block_number - ethereum_blockchain_height) > 30` |
| Sidecar reports large RPC / head gap | `jsonrpc_block_height_difference > 10` |
| Elevated peer disconnects | `increase(besu_peers_disconnected_total[15m]) > 5` |

---

## Metrics Troubleshooting[​](./index.md#metrics-troubleshooting "Direct link to Metrics Troubleshooting")

If `networkpolicies` is set in the platform operator `enabledOptions`, default isolation can block ingress from any of the compatible metrics ingestion options. Ensure the metric collector can reach the platform and runtime pods.

---
