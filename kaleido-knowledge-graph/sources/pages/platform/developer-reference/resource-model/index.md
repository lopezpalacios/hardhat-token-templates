---
title: "REST resource model"
source: https://docs.kaleido.io/platform/developer-reference/resource-model
scraped_at: 2026-07-23T15:53:35.966Z
---

# REST resource model

This document outlines standards that apply across the platform resource model.

> See [Resource model](../../kaleido-platform/key-concepts/resource-model/index.md) for an overview of the resources in the Kaleido platform, and how they fit together.

Full details of the individual API resource paths and operations are available via the [Kaleido platform API](../../using-the-platform/developers/api-reference/index.md).

## Resource IDs[​](./index.md#resource-ids "Direct link to Resource IDs")

Every resource in the platform is allocated an ID with a standardized structure that ensures global uniqueness within a type of resource. Every ID is in the following format:

`[RESOURCE_PREFIX]:[RESOURCE_SHORT_ID]`

where the `RESOURCE_PREFIX` is the type identifier and `RESOURCE_SHORT_ID` is a 10 character random alphanumeric unique identifier.

For example `s:abcde12345` is an example identifier for a service, whereas `ap:zyxwv09876` is an example for an application.

The `:` character in a resource ID is not valid in object names in the platform. As a result name-or-id semantics on URL paths are predictable.

> For the complete list of resource IDs in the plaform see [Simple types](../../digital-assets/tokenization/reference/simpletypes/index.md).

## Resource paths[​](./index.md#resource-paths "Direct link to Resource paths")

The platform and the majority of the service APIs provide a uniform REST resource model, with hierarchical paths.

Platform API examples:

- All environments with an account:
`/api/v1/environments`
- A service in an environment (id semantics):
`/api/v1/environments/e:6dfegty06h/services/s:tpruspe9a3`
- A service in an environment (name semantics):
`/api/v1/environments/dev-env/services/keys`

Service API examples:

- Keystores collection within a key manager service:
`/endpoint/dev-env/keys/rest/api/v2/keystores`
- A keystore (id semantics):
`/endpoint/e:6dfegty06h/s:tpruspe9a3/rest/api/v2/keystores/w:v50o4yvfq0`
- A keystore (name semantics):
`/endpoint/dev-env/keys/rest/api/v1/keystores/hd_wallet`

## Collection queries[​](./index.md#collection-queries "Direct link to Collection queries")

We provide a standardized query syntax for collections.

### Field selection[​](./index.md#field-selection "Direct link to Field selection")

Comma separated list of fields: `?fields=_id,name,description`

### Sorting[​](./index.md#sorting "Direct link to Sorting")

Comma separated list of fields, with `-` to invert the order: `?sort=name,-membership_id`

### Pagination[​](./index.md#pagination "Direct link to Pagination")

We use the limit & skip convention for pagination: `?limit=10&skip=50`

### Filtering[​](./index.md#filtering "Direct link to Filtering")

| operation | query string |
| --- | --- |
| equal | `?foo=bar` |
| equal | `?foo=!bar` |
| exists | `?foo=` |
| not exists | `?foo=!` |
| greater than | `?foo=<10` |
| less than | `?foo=>10` |
| greater than or equal to | `?foo=<=10` |
| less than or equal to | `?foo=>=10` |
| starts with | `?foo=^bar` |
| ends with | `?foo=$bar` |
| contains | `?foo=~bar` |
| in array | `?foo[]=bar&foo[]=baz` |
| not in array | `?foo[]=!bar&foo[]=!baz` |
