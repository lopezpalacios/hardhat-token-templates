---
title: "Reporting"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reporting
scraped_at: 2026-07-23T16:09:24.346Z
---

# Reporting

As described in the [asset data model](../datamodel/index.md) section, an asset manager provides a high performance data model for modeling assets in a high-level, un-opinionated way.

The reporting functionality in asset manager allows for that data model to be viewed in a customized way, and to be exported as reports for external consumption.

## Views[​](./index.md#views "Direct link to Views")

A `view` is a configurable, customizable view of the data within the data model. It provides a layer on top of the data model for querying and transforming data into a format that is more suitable for a particular use-case. In many scenarios, items in the data model are annotated with labels that capture some semantic meaning within a use-case. Views provide a way to elevate those labels as top-level properties in an API response and rendered as table columns within the asset manager UI.

### Creating a view[​](./index.md#creating-a-view "Direct link to Creating a view")

A view is made up of the following properties:

- a data model type from which the view will be derived
- a query on the existing items in the data model, described in more detail in the [query](../query/index.md) section
- a set of columns that define the properties of the data model item that are useful to expose in this view

Taking a simple example, perhaps a view is needed of all customer addresses known to the asset manager that have been reviewed and tagged by an internal auditing team, using the label `reviewed=true`. The following view would provide a simple, paginated API and table visualization in the UI of those addresses that have been reviewed:

```
{    "name": "reviewed",    "displayName": "Reviewed customers",    "type": "address",    "query": {        "labels": {            "equal": [                {                    "field": "'reviewed'",                    "value": "'true'"                }            ]        },    },    "columns": [        {            "label": "Customer",            "name": "displayName",            "field": "displayName"        },        {            "label": "Address",            "name": "address",            "field": "address"        }    ]}
```

### Paginating through views[​](./index.md#paginating-through-views "Direct link to Paginating through views")

Views support the same pagination properties as all other APIs within the Kaleido platform, so you can use `skip` and `limit` to request a single page of matching items in the view.

You may use `count=true` to retrieve a `total` property containing the total number of matching items. However as a higher-performance alternative there is an `allItems` property in the response; in order to paginate through an entire collection without incurring the cost of counting the total number of items on every API call, you can simply keep incrementing `skip` to get the next page until `allItems=true`.

## Reports[​](./index.md#reports "Direct link to Reports")

Once a `view` has been created, it is possible to create a report template which describes how to convert the data within that view into a report. You can choose the format of the report (JSON or CSV), and tune other parameters such as `batch size` (the number of records to process in each iteration), and `throttle` (a grace period between database accesses to manage load, specified in millisconds).

```
{    "name": "sample-report-template",    "displayName": "Sample report template",    "viewId": "vw:nqpixzueam",    "batchSize": 100,    "throttle": 10,    "format": "csv"}
```

From a report template, a report can be generated. The report will be generated in the background, and once complete will be available for download.
