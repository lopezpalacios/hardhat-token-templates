---
title: "API gateway"
source: https://docs.kaleido.io/platform/kaleido-platform/apigateway
scraped_at: 2026-07-23T15:54:08.788Z
---

# API gateway

The Kaleido platform is underpinned by a rich API surface, allowing for automation of all operations available in the Kaleido platform UI. In addition to the platform API layer, each service exposes APIs specific to that service, for example, the Hyperledger FireFly service can be configured to expose smart contract as JSON/HTTP APIs with accompanying Open API specifications. This provides developers with an HTTP API surface to code against, as opposed to learning and leveraging protocol-specific APIs and SDKs.

![API Gateway](../../../../assets/docs.kaleido.io/platform/assets/images/api-gateway-71b43873246a9ec36f99726fce98d655.png) The API Gateway is a reverse proxy component that sits in front of all API endpoints to provide authentication, authorisation and internal routing. All hostnames in the DNS zone of the Kaleido platform are bound to the API Gateway component so all ingress traffic is subject to its protection, even communication between the browser side UI code and the UI server. This includes all traffic for all accounts. The first responsibility of the API Gateway is to perform hostname resolution to determine which account is being accessed by each connection. Once the target account has been identified, the API Gateway performs the authentication (API Keys or OAuth tokens), authorisation (user based or application based) and routing (service runtime, platform API or UI) relating to that account.

> No service runtimes are exposed directly as an Ingress point. They all rely on API Gateway to ingest the incoming connections and proxy to them. This includes runtimes like the [EVM gateway](../../chain-infrastructure/evmgateways/overview/index.md), whose name might suggest otherwise but connections to it are also subject to the authentication and authorisation model described below. This is also true in the case where services have been assigned a dedicated hostname, for example a [Blockchain Indexer](../../chain-infrastructure/blockindexers/running-block-indexers/index.md) service. From an external connectivity perspective, that hostname is bound to the API gateway and will be used to identify the account and ultimately to route the request to the service runtime.

### Platform API[​](./index.md#platform-api "Direct link to Platform API")

The platform API exposes REST resources for access management and service lifecycle management. This allows you to:

- manage accounts and how they integrated with identity providers
- control which users can login to each account and what services they have access to within that account
- control how applications can connect to the API (Platform API and/or Service endpoints) and what services they have access to
- Create, modify and delete services, environments and network configurations

For complete specification of the Platform API see [Platform API Open API Spec](../../using-the-platform/developers/api-reference/index.md)

### Service Endpoints[​](./index.md#service-endpoints "Direct link to Service Endpoints")

Most services expose one or more endpoints that in turn expose that service's capabilities as an HTTP API. Different services will expose different types of endpoints. The categories of endpoint types are:

- **REST** A RESTful API that exposes the capabilities of the service in the form of resource collections which each have a defined HTTP Path and operations on those resource (e.g. Create, Read, Update, Delete) mapping to HTTP Methods on those Paths (POST, GET, PATCH/PUT, DELETE). REST Endpoints typically also provide Open API documents and Swagger UI to help developers understand and experiment with the API spec.
- **WS** WebSocket based event interface.
- **Rest-and-WS** A single endpoint that provides both REST and WebSocket interface.
- **JSONRPC** A JSONRPC endpoint implements the [JSONRPC spec](https://www.jsonrpc.org/specification) and is typically exposed by blockchain nodes and [EVM gateways](../../chain-infrastructure/evmgateways/overview/index.md). This is a specific flavour of RPC which is the Ethereum specification for JSON RPC.
- **JSONRPCWS** Usually provided on the same service as `JSONRPC` and offering the same capability, however with `JSONRPCWS` the HTTP connection is upgraded to Websocket protocol and the RPC requests are sent over that Websocket connection. This means that several requests can be made without requiring a new connection for each request.
- **GRAPHQL** GraphQL endpoints implement the [GraphQL Spec](https://spec.graphql.org/) which allows the client to express a query and to define sparsity of the data returned.

To discover the list of endpoints available for all service instances in an environment and the list of URLs that each endpoint is exposed on, you can issue a `GET` request to the `/api/v1/environments/{environment-id}/services` path or if you are targeting a specific service instance in an environment, you can call `/api/v1/environments/{environment-id}/services/{service-id}`.

For example:

```
"endpoints": {        "rest": {            "type": "rest",            "urls": [                "https://hostname.example/endpoint/environment1/service1/rest",                "https://hostname.example/endpoint/e:1234567890/s:1234567890/rest"            ],            "versions": {                "v1": {                    "openapi": [                        "https://hostname.example/endpoint/environment1/service1/rest/api/v1/openapi.yaml",                        "https://hostname.example/endpoint/environment1/service1/rest/api/v1/openapi.json"                    ]                }            }        }    }
```

View the platform API Open API Spec in the Configurations tab of the console for more precise reference of this, and other, APIs.

### Authenticating with platform endpoints[​](./index.md#authenticating-with-platform-endpoints "Direct link to Authenticating with platform endpoints")

See the developer topic [Authentication and authorization](../../using-the-platform/developers/authentication-and-authorization/index.md) on how to authenticate with endpoints in the platform.

### Hostnames[​](./index.md#hostnames "Direct link to Hostnames")

Each Kaleido platform instance accepts Ingress on at least one dedicated DNS zone. All connections to all subdomains of those DNS zones are routed to the API Gateway where hostname resolution is performed. Hostnames are allocated to accounts, OIDC Clients and services. Hostnames are always a single level of subdomain under the instance's DNS zone.

**Account Hostnames** - Each account is allocated a hostname when it is created. That hostname can be used to invoke the platform API and any endpoint of any service that is provisioned in that account.

**Service Hostnames** - In addition to all service endpoints being available on the hostname of the owning account, optionally certain services can be assigned a hostname that is dedicated to that single service. This can be useful in the case of protocols such as JSONRPC where typically all HTTP calls are targeted at the root path `/` and sharing a hostname with other services would not be feasible.

**oidc-client Hostnames** - To support OIDC login flows, each account is associated with an OIDC Client. Many accounts can share the same OIDC Client. This affords the Kaleido platform administrators with the option to segregate the access control model across accounts without increasing the overhead of administration on the OIDC provider system. A single OIDC Client can be defined in the OIDC provider and a redirect URL is specified as part of that definition. The redirect will be based on the oidc-client hostname.
