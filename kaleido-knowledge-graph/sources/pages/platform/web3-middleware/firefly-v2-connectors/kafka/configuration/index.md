---
title: "Configuration"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/kafka/configuration
scraped_at: 2026-07-23T15:55:30.433Z
---

# Configuration

This page describes how to create and configure a Kafka connector service through the platform API. It assumes the workflow engine, and the Kafka broker are already running.

## Creating the service[​](./index.md#creating-the-service "Direct link to Creating the service")

Create a Kafka connector service by calling the platform services API:

**`POST /api/v1/environments/{envId}/services`**

```
{  "type": "KafkaConnectorService",  "name": "kafkaconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "brokers": ["broker.example.com:9093"],    "topics": ["blockchain-events"],    "acks": "all",    "tls": {      "ca": { "fileRef": "#kafkaTls.ca" },      "cert": { "fileRef": "#kafkaTls.cert" },      "key": { "fileRef": "#kafkaTls.key" }    },    "sasl": {      "enabled": true,      "mechanism": "SCRAM-SHA-512",      "auth": { "credSetRef": "kafkaSaslAuth" }    }  },  "credSets": {    "kafkaSaslAuth": {      "type": "basic_auth",      "basicAuth": {        "username": "my-kafka-user",        "password": "my-kafka-password"      }    }  }}
```

The `config` object contains the Kafka broker connection and producer settings. The `credSets` object holds sensitive credentials referenced from within the config.

## Config reference[​](./index.md#config-reference "Direct link to Config reference")

### `config`[​](./index.md#config "Direct link to config")

| Field | Type | Description | Required | Default |
| --- | --- | --- | --- | --- |
| `brokers` | `string[]` | Kafka broker addresses (`host:port`). Provide at least one bootstrap server. | Yes | -- |
| `topics` | `string[]` | Kafka topic names. One event processor handler is registered per topic (see [event streams](../event-streams/index.md)). | Yes | -- |
| `acks` | `string` | Required acknowledgments: `"all"`, `"1"`, or `"0"` | No | `"all"` |
| `tls` | `object` | TLS settings (see below) | No | disabled |
| `partitioner` | `string` | Kafka partitioner: `"consistent_random"`, `"random"`, `"murmur2_random"`, or `"murmur2"` | No | `"consistent_random"` |
| `sasl` | `object` | SASL authentication settings (see below) | No | disabled |

### `config.tls`[​](./index.md#configtls "Direct link to configtls")

TLS is enabled by supplying X.509 certificate references. Each field is a `fileRef` pointing to a file within a named file set (convention: `#<fileSetName>.<fileName>`).

| Field | Type | Description |
| --- | --- | --- |
| `ca` | `object` | CA certificate for verifying the broker. `{ "fileRef": "#<fileSet>.<file>" }` |
| `cert` | `object` | Client certificate (for mTLS). `{ "fileRef": "#<fileSet>.<file>" }` |
| `key` | `object` | Client private key (for mTLS). `{ "fileRef": "#<fileSet>.<file>" }` |

All three fields (`ca`, `cert`, `key`) must be provided for TLS to be enabled. The referenced files are supplied through the service's `fileSets`, which map to Kubernetes secrets.

### `config.sasl`[​](./index.md#configsasl "Direct link to configsasl")

| Field | Type | Description | Default |
| --- | --- | --- | --- |
| `enabled` | `boolean` | Enable SASL authentication | `false` |
| `mechanism` | `string` | `"PLAIN"`, `"SCRAM-SHA-256"`, or `"SCRAM-SHA-512"` | `"PLAIN"` |
| `auth.credSetRef` | `string` | Name of the credential set containing username and password | -- |

The security protocol is derived automatically based on whether `tls` and `sasl` are configured:

| TLS | SASL | Protocol |
| --- | --- | --- |
| no | no | `PLAINTEXT` |
| yes | no | `SSL` |
| no | yes | `SASL_PLAINTEXT` |
| yes | yes | `SASL_SSL` |

### `credSets`[​](./index.md#credsets "Direct link to credsets")

Credential sets hold sensitive values separately from the config. The Kafka connector uses `basic_auth` credential sets for SASL authentication:

| Field | Type | Description |
| --- | --- | --- |
| `type` | `string` | Must be `"basic_auth"` |
| `basicAuth.username` | `string` | SASL username |
| `basicAuth.password` | `string` | SASL password |

## Updating the service[​](./index.md#updating-the-service "Direct link to Updating the service")

Update an existing service's configuration:

**`PUT /api/v1/environments/{envId}/services/{serviceId}`**

The request body is the same shape as the create call. Fields not provided are left unchanged.

## Examples[​](./index.md#examples "Direct link to Examples")

### Minimal (no auth, plaintext)[​](./index.md#minimal-no-auth-plaintext "Direct link to Minimal (no auth, plaintext)")

**`POST /api/v1/environments/{envId}/services`**

```
{  "type": "KafkaConnectorService",  "name": "kafkaconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "brokers": ["kafka-bootstrap:9092"],    "topics": ["debug"]  }}
```

### SASL + TLS[​](./index.md#sasl--tls "Direct link to SASL + TLS")

**`POST /api/v1/environments/{envId}/services`**

```
{  "type": "KafkaConnectorService",  "name": "kafkaconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "brokers": [      "broker1.example.com:9093",      "broker2.example.com:9093"    ],    "topics": ["blockchain-events", "audit-events"],    "acks": "all",    "tls": {      "ca": { "fileRef": "#kafkaTls.ca" },      "cert": { "fileRef": "#kafkaTls.cert" },      "key": { "fileRef": "#kafkaTls.key" }    },    "sasl": {      "enabled": true,      "mechanism": "SCRAM-SHA-512",      "auth": { "credSetRef": "kafkaSaslAuth" }    }  },  "fileSets": {    "kafkaTls": {      "name": "kafkaTls",      "files": {        "ca":   { "type": "pem", "data": { "text": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----" } },        "cert": { "type": "pem", "data": { "text": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----" } },        "key":  { "type": "pem", "data": { "text": "-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----" } }      }    }  },  "credSets": {    "kafkaSaslAuth": {      "type": "basic_auth",      "basicAuth": {        "username": "kafkaconnect",        "password": "secret"      }    }  }}
```

The platform creates the backing Kubernetes secret from the uploaded file data and wires it to the service automatically.

### Multiple topics[​](./index.md#multiple-topics "Direct link to Multiple topics")

Each topic in `config.topics` registers a separate handler with the workflow engine (e.g. `kafka.producer.blockchain-events`, `kafka.producer.audit-events`). You then create separate [event streams](../event-streams/index.md) that route different event sources to each handler.
