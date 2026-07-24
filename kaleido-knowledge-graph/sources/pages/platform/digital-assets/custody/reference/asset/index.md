---
title: "Asset"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/asset
scraped_at: 2026-07-23T16:09:16.991Z
---

# Asset

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "was:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "Asset 1",    "symbol": null,    "protocolId": null,    "accountIdentifierType": null,    "accountIdentifierTypes": null,    "description": "Some ERC-20 on L2 XYZ",    "color": "#ffeedd",    "config": {        "decimals": 18,        "units": [            {                "name": "a",                "factor": 0,                "prefix": true            },            {                "name": "f",                "factor": 3,                "prefix": true            },            {                "name": "p",                "factor": 6,                "prefix": true            },            {                "name": "n",                "factor": 9,                "prefix": true            },            {                "name": "μ",                "factor": 12,                "prefix": true            },            {                "name": "m",                "factor": 15,                "prefix": true            }        ],        "transfers": {            "backend": "am-assetmgr1",            "backendId": "pool_0x59bdfd80b4f00c26848ece70b0df36bf74e877d6"        },        "operations": {            "transfer": {                "schema": {                    "additionalProperties": false,                    "properties": {                        "from": {                            "type": "string"                        },                        "options": {                            "additionalProperties": true,                            "type": "object"                        },                        "to": {                            "type": "string"                        },                        "value": {                            "type": "string"                        }                    },                    "required": [                        "to",                        "value"                    ],                    "type": "object"                },                "fieldMapping": "{\n\t\"from\": $lowercase(request.input.from ? request.input.from : account.identifier),\n\t\"to\": $lowercase(request.input.to),\n\t\"amount\": request.input.value\n}",                "backend": "ff-1",                "backendMapping": "{\n\t\"input\": {\n\t\t\"from\": $lowercase(request.input.from ? request.input.from : account.identifier),\n\t\t\"to\": $lowercase(request.input.to),\n\t\t\"amount\": request.input.value\n\t},\n\t\"options\": request.input.options,\n\t\"key\": account.identifier,\n\t\"apiName\": \"erc20\",\n\t\"methodName\": \"transfer\"\n}"            }        }    },    "iconId": "wic:abcde12345",    "labels": null}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | The name of the asset | `string` |
| `symbol` | The symbol for the asset | `string` |
| `protocolId` | The protocol / blockchain identifier for this asset - such as its ethereum address | `string` |
| `accountIdentifierType` | The primary account identifier type used to identify account/holder of this asset, such as an Ethereum address, Bitcoin SegWit address, Bitcoin Legacy address, Solana address, or a Canton key fingerprint | `string` |
| `accountIdentifierTypes` | A list of all account identifier types can be used to identify an account/holder of this asset, all of which will be resolved automatically for a new account. The primary accountIdentifierType is automatically included as the first item in this list | `string[]` |
| `description` | The description of the asset | `string` |
| `color` | A HTML color to associate with the asset - randomly allocated if not supplied | `string` |
| `config` | The asset configuration | [`AssetConfig`](./index.md#assetconfig) |
| `iconId` | The id of the icon associated with the asset, if one has been uploaded | [`KID`](../simpletypes/index.md#kid) |
| `attachedPolicies` | The policies that are attached to the asset | [`AttachedPolicy\[\]`](index.md#attachedpolicy) |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |

## AssetConfig[​](./index.md#assetconfig "Direct link to AssetConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `decimals` | The number of decimals used in fixed precision integers to store fractional value of this asset | `int` |
| `units` | When displaying amounts of this asset, small values can be expressed with sub-units - such as in Ether you might use 'gwei' for smaller amounts | [`AssetUnit\[\]`](index.md#assetunit) |
| `transfers` | The backend configuration for querying a list of transfers for this asset | [`AssetConfigTransfers`](./index.md#assetconfigtransfers) |
| `operations` | Map of definitions for operations for this asset, such as 'transfer' | `map[string]`[`AssetConfigOp`](./index.md#assetconfigop) |

## AssetUnit[​](./index.md#assetunit "Direct link to AssetUnit")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The unit name | `string` |
| `factor` | The base 10 factor this unit represents - such as a factor '9' meaning each unit is 1000000000 (10^9) of the raw integer value | `int` |
| `prefix` | If true, then the unit should be returned as a prefix to the symbol like 'micro COINS' - make sure the unit ends in a space if you want one | `bool` |

## AssetConfigTransfers[​](./index.md#assetconfigtransfers "Direct link to AssetConfigTransfers")

| Field Name | Description | Type |
| --- | --- | --- |
| `assetBootstrapMapping` | JSONata mapping to use to bootstrap the datamodel upon creation of the new asset | `string` |
| `accountIdentifierMapping` | JSONata mapping to generate the identifier string to be stored for each new account when it is created. For single key wallets this will default to the primary identifier for the key. For multi-account wallets the mapping must be present. The identifier can be any string, and will map to an 'address' in the Asset Manager data model on query | `string` |
| `accountBootstrapMapping` | JSONata mapping to use to bootstrap the datamodel upon creation of a new account (blockchain account if configured on the asset, or virtual account if configured on an omnibus virtual account) | `string` |
| `identifierBootstrapMapping` | JSONata mapping to use to bootstrap the datamodel upon creation of a new identifier for the account | `string` |
| `backend` | The backend to use for querying transfers | `string` |
| `backendId` | Optional identifier for this asset in the backend - if the 'name' and 'protocolId' are insufficient | `string` |
| `backendType` | The translated to the 'parent.type' ('pool' or 'asset') on datamodel queries for transfers and balance changes. If unset, the query will select all entries for the 'asset' (instead of a 'parent.ref') | `string` |

## AssetConfigOp[​](./index.md#assetconfigop "Direct link to AssetConfigOp")

| Field Name | Description | Type |
| --- | --- | --- |
| `schema` | The schema to validate the incoming request against and publish on the OpenAPI for this asset | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `fieldMapping` | JSONata mapping from the request & account to from/to/amount to store in the request (if available) | `string` |
| `flow` | The flow to use for the operations of this asset in the workflow engine | `string` |
| `backend` | The backend to use for this asset operation (when not bound to a workflow engine) | `string` |
| `backendMapping` | JSONata mapping from the request & account to the request to pass to the backend | `string` |
| `workflowOperationName` | The name of the operation to use for this asset operation in the workflow engine | `string` |
| `workflowInputMapping` | JSONata mapping from the request & account to the input of the workflow engine transaction | `string` |

## AttachedPolicy[​](./index.md#attachedpolicy "Direct link to AttachedPolicy")

| Field Name | Description | Type |
| --- | --- | --- |
| `policyDeploymentId` | The ID of the policy deployment that is attached to the wallet | [`KID`](../simpletypes/index.md#kid) |
| `name` | The name of the policy that is attached to the wallet | `string` |
| `description` | The description of the policy that is attached to the wallet | `string` |
