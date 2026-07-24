---
title: "Access control model"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/access-control-model
scraped_at: 2026-07-23T16:09:24.412Z
---

# Access control model

The platform's access control model allows for organizations to grant user and external application permission to the platform and its resources.

### Access control overview[​](./index.md#access-control-overview "Direct link to Access control overview")

The platform's access control model is orientated across 3 concepts:

- The **resource** that access is being granted to
- The **action** that is permitted to be performed on that resource
- The **level** of permissable access required to be able to perform that action on that resource

An access will have a **level** associated with it and will be one of the following:

- administrator - full administrator permission
- use - the permission to use the resource it is associated with
- fine-grained - a specific ruleset that defines the granuality of the access
- access-policy - a policy based access, that is applicable to the resource or resources that it applies to

The access model for a resource (or set of resources) are detailed in separate access control tables such as this for one access control point for an **account**:

|  | View |
| --- | --- |
| Account (administrator) | - self - child accounts |

To fully understand the access control that the table conveys for an entity (a user in a user group, or an application), the table should be read in the following order:

1. For a given **Account** resource
2. an entity with **Account (administrator)** access
3. has the permission to **View**
4. the **Account** itself (**self**) and all **child accounts**

### Platform API access[​](./index.md#platform-api-access "Direct link to Platform API access")

The [platform API](../../apigateway/index.md#platform-api) is the RESTful API for all the core resources within the platform. Permission to use the platform API to manage resources within the platform is determined based upon the access that is permitted to those resources.

A user or an application will only be granted access to the platform API if any of the following are true:

- has **administrator** privilages on the account
- has **use** access to a stack
- has **use** access to a service (not fine-grained)

If none of the above are true then no access to the platform API will be permitted.

Refer to the individual resources for their specific access control model in the platform using the platform API:

- [Accounts](./index.md#accounts)
- [Environments](./index.md#environments)
- [Stacks](./index.md#stacks)
- [Network configurations](./index.md#network-configurations)
- [Runtimes](./index.md#runtimes)
- [Services](./index.md#services)
- [Users, groups, applications and API keys](./index.md#users-groups-applications-api-keys-and-endpoint-mtls-certificates)

Access to the API of an individual service is detailed in [service API access](./index.md#services).

#### Accounts[​](./index.md#accounts "Direct link to Accounts")

An [account](../../key-concepts/accounts/index.md) is the administrative security domain of the platform. All platform resources are created in the context of an account. Access to an account can be controlled as follows:

|  | View | Create, Update, Delete |
| --- | --- | --- |
| Account (administrator) | - self - child accounts | - child accounts |
| Stack (use) | - containing the stack |  |
| Service (use) | - containing the service |  |

- **containing the stack** - refers to an account that contains a stack where use permission has been granted (through the existence of a [stack access](../../key-concepts/stacks/index.md#stack-access-management)).
- **containing the service** - refers to an account that contains a service where use permission has been granted (through the existence of a [service access](../services/index.md)).

#### Environments[​](./index.md#environments "Direct link to Environments")

An [environment](../../key-concepts/environments/index.md) is a single logical grouping of account resources. An environment is scoped to a single account, and multiple environments can exist in an account. Access to an environment can be controlled as follows:

|  | View | Create, Update, Delete |
| --- | --- | --- |
| Account (administrator) | - in an account | - in an account |
| Account (access policy) | - subject to policy | - subject to policy |
| Stack (use) | - containing the stack |  |
| Service (use) | - containing the service |  |

- **containing the stack** - refers to an environment that contains a stack where use permission has been granted (through the existence of a [stack access](../../key-concepts/stacks/index.md#stack-access-management)).
- **containing the service** - refers to an environment that contains a service where use permission has been granted (through the existence of a [service access](../services/index.md)).

#### Stacks[​](./index.md#stacks "Direct link to Stacks")

A [stack](../../key-concepts/stacks/index.md) provides a logical grouping of related services orientated for specific use cases, business units or architectures. Access to a stack can be managed through the use of a [stack access](../../key-concepts/stacks/index.md#stack-access-management). The full access model to a stack can be controlled as follows:

|  | View | Create, Update, Delete | Control access | Metrics (view) | Logs (view) |
| --- | --- | --- | --- | --- | --- |
| Account (administrator) | - in account | - in account | - in account | - in account | - in account |
| Stack (use) | - self |  |  | - self | - self |
| Service (use) |  |  |  |  |  |

#### Network configurations[​](./index.md#network-configurations "Direct link to Network configurations")

A [network configuration](../../key-concepts/networks/index.md) acts as an anchor object for multiple services that need to communicate with one another. Access to a network configuration can be controlled as follows:

|  | View | Create, Update, Delete |
| --- | --- | --- |
| Account (administrator) | - in account | - in account |
| Stack (use) | - referenced by the stack |  |
| Service (use) |  |  |

- **referenced by the stack** - refers to a network configuration that is directly referenced by the stack. A network configuration can be referenced by multiple stacks.

#### Runtimes[​](./index.md#runtimes "Direct link to Runtimes")

A [runtime](../../key-concepts/runtimes/index.md) is the runnable container of function for a service. Operational logs and metrics information for a runtime can be viewed with the appropriate access. Access to a runtime can be controlled as follows:

|  | View | Create, Update, Delete | Metrics (view) | Logs (view) |
| --- | --- | --- | --- | --- |
| Account (administrator) | - in account | - in account | - in account | - in account |
| Stack (use) | - dedicated to the stack |  | - dedicated to the stack | - dedicated to the stack |
| Service (use) |  |  |  |  |

- **dedicated to the stack** - refers to a runtime that is reserved for use entirely by resources only in that stack. This is not containment of the runtime.

#### Services[​](./index.md#services "Direct link to Services")

A [service](../../key-concepts/services/index.md) is single packaged capability in the platform. Access to a service can be managed through the use of a [service access](../services/index.md). The full access model to a service can be controlled in the following manner:

|  | View | Create, Update, Delete | Control Access |
| --- | --- | --- | --- |
| Account (administrator) | - in account | - in account | - in account |
| Stack (use) | - dedicated to the stack |  |  |
| Service (use) | - self |  |  |

- **dedicated to the stack** - refers to a service that is reserved for use entirely by resources only in that stack. This is not containment of the service.

#### OIDC clients[​](./index.md#oidc-clients "Direct link to OIDC clients")

An [OIDC client (or Identity Provider)](../../key-concepts/identity-providers/index.md) is used to verify all administrative access to the platform against a remote Identity and Access Management (IAM) system. Access to an OIDC client can be controlled as follows:

|  | View | Create, Update, Delete |
| --- | --- | --- |
| Account (administrator) | - in account | - in account |
| Stack (use) |  |  |
| Service (use) |  |  |

#### Users, Groups, Applications, API Keys and Endpoint mTLS Certificates[​](./index.md#users-groups-applications-api-keys-and-endpoint-mtls-certificates "Direct link to Users, Groups, Applications, API Keys and Endpoint mTLS Certificates")

[User, Groups](../../key-concepts/users/index.md), [Applications](../../key-concepts/applications/index.md), [API keys](../applications/index.md#api-keys) and [Endpoint mTLS Certificates](../../key-concepts/endpoint-mtls-certificates/index.md) are the core entities within access management to manage access to the platform. They themselves are subject to an access control model as follows:

| | View | Create, Update, Delete | | --- | --- | --- | | Account (administrator) | - in account | - in account | | Stack (use) | | | | Service (use) | | |

### Service API access

The majority of services within the platform offer their own consumable API as a single or set of endpoints. The API of a service is also a part of the access control model but separate to the main platform API. Access to a service's API can be one of either:

- full - the access permitted is the entire API (all endpoints) for the service
- fine-grained - the access permitted is determined by a custom ruleset (or rulesets)

There is an additional form of access known as service access policy. This access is not enforceable at the API surface area for a service. It is enforced by the service within the context of fulfilling a request received by a service's API. An example of service access policy in the platform is a [keystore permission](../../../web3-middleware/key-management/permissions/index.md).

The access control model for a service's API is as follows:

|  | Full | Custom ruleset | Custom policy |
| --- | --- | --- | --- |
| Account (administrator) | - in account |  |  |
| Stack (use) | - dedicated to the stack |  |  |
| Service (use) | - self |  |  |
| Service (fine-grained) |  | - self |  |
| Service (access policy) |  |  | - self |

Note: **dedicated to the stack** - refers to a service that is reserved for use entirely by resources only in that stack. This is not containment of the service.
