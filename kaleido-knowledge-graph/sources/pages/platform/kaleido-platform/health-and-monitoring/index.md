---
title: "Health & monitoring"
source: https://docs.kaleido.io/platform/kaleido-platform/health-and-monitoring
scraped_at: 2026-07-23T15:54:11.199Z
---

# Health & monitoring

The Kaleido platform surfaces health and monitoring metrics for granular insights into the health and performance of runtime resources.

##

### Resource monitoring[​](./index.md#resource-monitoring "Direct link to Resource monitoring")

#### Performance metrics[​](./index.md#performance-metrics "Direct link to Performance metrics")

Runtime performance metrics can be viewed in the UI on their environment or stack panels. Navigating to the **Monitoring** section provides a view of CPU and memory usage for the selected runtime resources across a specfied time period.

For certain runtimes (for example Besu and IPFS nodes), storage usage metrics are also available, detailing disk usage for a given container.

Runtime performance metrics are available through the platform API as well. (see the [platform API](../../using-the-platform/developers/api-reference/index.md) for all available metrics APIs):

- `/api/v1/cpuRange/` and `/api/v1/cpuResources/`- for CPU usage metrics
- `/api/v1/memoryRange/` and `/api/v1/memoryResources/`- for memory usage metrics
- `/api/v1/storageRange/`- for storage usage metrics

#### Environment metrics (Prometheus)[​](./index.md#environment-metrics-prometheus "Direct link to Environment metrics (Prometheus)")

The Kaleido platform exposes Prometheus-formatted metrics per environment so you can scrape them into Prometheus, or other metrics backends.

**How to scrape**

- **Endpoint:** `GET /api/v1/environments/{environmentId}/metrics`
- **Rate limiting:** The environment metrics API is rate-limited; use a reasonable scrape interval (e.g. 60s).

**Example Prometheus scrape config**

```
scrape_configs:  - job_name: 'kaleido-environment'    metrics_path: '/api/v1/environments/e:YOUR_ENVIRONMENT_ID/metrics'    scheme: 'https'    static_configs:      - targets: ['https://account1.kaleido.dev']    basic_auth:      username: 'api_key_name'      password: 'api_key_value'    scrape_interval: 60s
```

Replace `e:YOUR_ENVIRONMENT_ID` with your environment ID (e.g. `e:12345`), point `targets` at your Kaleido API endpoint (e.g. `account1.kaleido.dev`), and set `basic_auth.username` and `basic_auth.password` to your API key credentials. For password from a file, use `password_file: '/path/to/file'` instead of `password`.

**Available metrics**

| Metric | Type | Description |
| --- | --- | --- |
| `kld_environment_info` | gauge | Details of each Kaleido environment (account_id, environment_id, environment_name, tag, update_strategy, version). |
| `kld_runtime_info` | gauge | Details of each Kaleido runtime (account_id, environment_id, name, runtime_id, runtime_type, size, stack_id, status, zone). |
| `kld_service_info` | gauge | Details of each Kaleido service (account_id, environment_id, name, runtime_id, service_id, service_type, stack_id, status). |
| `kld_runtime_cpu_usage` | gauge | CPU usage for each runtime container (per environment, runtime, container, runtime_type). |
| `kld_runtime_cpu_limit` | gauge | CPU limit for each runtime container. |
| `kld_runtime_cpu_request` | gauge | CPU request for each runtime container. |
| `kld_runtime_memory_usage` | gauge | Memory usage for each runtime container (bytes). |
| `kld_runtime_memory_limit` | gauge | Memory limit for each runtime container (bytes). |
| `kld_runtime_memory_request` | gauge | Memory request for each runtime container (bytes). |

Common labels on runtime metrics include `component` (e.g. `service_manager`), `environment_id`, `runtime_id`, `container` (e.g. `besu`, `firefly`, `sidecar`), and `runtime_type` (e.g. `BesuNodeRuntime`, `FireflyRuntime`). Use these labels to filter and aggregate in PromQL or dashboards.

#### Service Metrics[​](./index.md#service-metrics "Direct link to Service Metrics")

View the `Endpoints` panel to find the metrics endpoints specific to these services:

- Besu
- Firefly
- Keystores

### Runtime status[​](./index.md#runtime-status "Direct link to Runtime status")

When viewing a runtime in the UI the following status information is available:

- Status - the current status of the runtime. For example `Ready`, `Paused`, `Pending`, `Deleting`
- Reason - the last reason for the current status
- Message - additional information about the current status
- Updated - when the last update to the status took place

### Runtime logs[​](./index.md#runtime-logs "Direct link to Runtime logs")

The logs for a single runtime can be downloaded directly in the platform UI or using the platform API.

In the UI navigate to the runtime and select **Download logs**, then specify a time range for the set of logs to be downloaded.

Alternatively use the `/api/v1/logs/` API route to download the logs for a given runtime in a given environment.
