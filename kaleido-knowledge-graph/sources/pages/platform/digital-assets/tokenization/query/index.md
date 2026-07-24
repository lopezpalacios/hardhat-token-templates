---
title: "Data query"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/query
scraped_at: 2026-07-23T15:53:53.576Z
---

# Data query

There are two sets of APIs to query the data model:

### Simple collection scoped query APIs[​](./index.md#simple-collection-scoped-query-apis "Direct link to Simple collection scoped query APIs")

`GET` APIs on individual collections, such as `/assets/{asset}/fragments`

- These are good for navigating to and exploring children of one particular item in the data model
- Filtering is available using query parameters
- Relationships in path parameters, like `{asset}` above support name-or-ID semantics
- Query parameters for optional relationships like `pool=` query parameter on `fragment` **only support IDs**

The [query string syntax](https://hyperledger.github.io/firefly/latest/reference/api_query_syntax/) supported for these APIs is the same as Hyperledger FireFly.

### Bulk Query API[​](./index.md#bulk-query-api "Direct link to Bulk Query API")

`POST` `/bulk/query`

**This is the primary tool your applications should use to query the data model.**

This is the API used by the [Query data model](../automation/steps/index.md) task step.

This option has a number of significant advantages over the simple collection scoped query APIs:

- A powerful JSON query input format, with support for complex nested queries
- Supports querying multiple different types of object in one efficient API call
- Allows name-or-ID semantics for all relationships, including optional ones

The rest of this document focusses on the filtering syntax for this bulk query API.

### Filtering[​](./index.md#filtering "Direct link to Filtering")

All items within a data model can be filtered, paginated, and sorted with the same consistent filtering language.

A filter is a JSON object that defines a set of conditions that matching items must meet, along with pagination and ordering controls.

Let's start with an example of a simple `equal` filter:

```
{  "equal": [    {      "field": "name",      "value": "my-item"    }  ]}
```

This will return all items with a name equal to `my-item`.

### Combining filters[​](./index.md#combining-filters "Direct link to Combining filters")

The filter can be refined further by adding another object to the array:

```
{  "equal": [    {      "field": "name",      "value": "my-item"    },    {      "field": "type",      "value": "things"    }  ]}
```

This will return all items with a name equal to `my-item` *and* type equal to `things`.

In addition to the `equal` property, the following properties are available:

- contains
- startsWith
- lessThan
- lessThanOrEqual
- greaterThan
- greaterThanOrEqual
- isNull
- in (where in this case the property is called `values` and is an array)

These can all be added to the filter in any combination. Items matching *all* of the provided filters will be returned.

### Filtering with OR semantics[​](./index.md#filtering-with-or-semantics "Direct link to Filtering with OR semantics")

In order to find items that match one set of filters *or* another set of filters, there is the `or` property. The `or` property takes an array of filters and returns all items that match any one of the set. For example, to return all items named either `thing-1` or `thing-2`:

```
{  "or": [    {      "equal": [        {          "field": "name",          "value": "thing-1"        }      ]    },    {      "equal": [        {          "field": "name",          "value": "thing-2"        }      ]    }  ]}
```

### Filtering with labels[​](./index.md#filtering-with-labels "Direct link to Filtering with labels")

It is also possible to specify a set of label filters. The example below returns all items that have no label called `reviewed`. Labels can be filtered using the same set of filter types described above. Label filters can be appllied at the top-level only; it is not possible to have label filters nested within other filters.

```
{  "labels": [    {      "null": [        {          "field": "reviewed"        }      ]    }  ]}
```

### Paginating[​](./index.md#paginating "Direct link to Paginating")

A filter object also accepts `skip` / `limit` pagination properties, and a `count` boolean which will perform a count of the total number of matches and return it in the reponse as a `total` property. `count` is false by default.

### Sorting[​](./index.md#sorting "Direct link to Sorting")

A filter object supports a `sort` property, which is an array of strings to sort the items by. Each entry in the array should be a property name, and may be prefixed by a `+` or `-` sign to indicate sort order. `+` is the default if not specified. For example, a sort field of `['status', '-name']` would sort first by status alphabetically, then by name in reverse alphabetical order.
