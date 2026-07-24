---
title: "Simple Types"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/reference-policy/simpletypes
scraped_at: 2026-07-23T16:09:20.673Z
---

# Simple Types

## KID[​](./index.md#kid "Direct link to KID")

Kaleido IDs are made up of a type identifier and a 10 character random alphanumeric identifier.

`s:abcde12345` is a an example identifier for a service.

Note that the `:` character in a Kaleido ID is not valid in object names in the platform. As a result name-or-id semantics on URL paths are predictable.

| Prefix | Description |
| --- | --- |
| `a` | Account |
| `e` | Environment |
| `k` | Key |
| `w` | Keystore |
| `n` | Network |
| `s` | Service |
| `r` | Runtime |
| `h` | Hostname |
| `g` | Groups |
| `p` | Policies |
| `u` | Users |
| `ur` | User roles |
| `i` | Identity provider |
| `ap` | Application |
| `st` | Stack |
| `fs` | FileSet |
| `cs` | CredSet |
| `tk` | Task |
| `tv` | Task version |
| `ti` | Task invoke |
| `pc` | Policy |
| `pv` | Policy version |
| `vw` | View |
| `rp` | Report |
| `rpt` | Report template |
| `sap` | Service application permission |
| `sta` | Stack access |
| `fsf` | FileSetFile |
| `gpm` | GroupMember |
| `saa` | Service application access |
| `sga` | Service group access |
| `fsb` | FireFly listener |
| `dml` | Data model listener |
| `dms` | Data model subscription |
| `cca` | Client CA certificate |
| `dnr` | DNS registration |
| `amv` | Asset manager variable |
| `aap` | Account access policy |
| `wcn` | Keystore constructor |
| `kmf` | Key manager folder |
| `kpm` | Key private material |
| `kpi` | Key public identifier |
| `asr` | Key manager - Async request |
| `ara` | Key manager - Async request activity record |
| `flw` | Workflow |
| `flv` | Workflow version |
| `ftx` | Workflow engine transaction |
| `fre` | Workflow engine request event |
| `fst` | Workflow engine stream |
| `fsf` | Workflow engine stream factory |
| `fem` | Workflow engine event matcher |
| `fex` | Workflow engine executor |
| `fsu` | Workflow state update |
| `fsh` | Workflow scheduler |
| `fhb` | Workflow handler binding |
| `fsb` | Workflow subflow binding |
| `fcb` | Workflow config binding |
| `fct` | Workflow config profile type |
| `fcp` | Workflow config profile |
| `wal` | Wallet manager - Wallet |
| `wac` | Wallet manager - Account |
| `was` | Wallet manager - Asset |
| `wic` | Wallet manager - Icon |
| `wid` | Wallet manager - Identifier |
| `wky` | Wallet manager - Wallet Key |
| `wrq` | Wallet manager - Request |
| `wow` | Wallet manager - Omnibus wallet |
| `wop` | Wallet manager - Omnibus pool |
| `woa` | Wallet manager - Omnibus pool account |
| `wov` | Wallet manager - Omnibus virtual account |
| `wod` | Wallet manager - Omnibus deposit account |
| `act` | Asset Model - Activity |
| `ast` | Asset Model - Asset |
| `aad` | Asset Model - Address |
| `abc` | Asset Model - Balance Change |
| `aco` | Asset Model - Collection |
| `adt` | Asset Model - Data |
| `aev` | Asset Model - Event |
| `aes` | Asset Model - Event stream |
| `afg` | Asset Model - Fragment |
| `alv` | Asset Model - Label value |
| `ant` | Asset Model - NFT |
| `apl` | Asset Model - Pool |
| `atf` | Asset Model - Transfer |
| `nc` | Network - Connector |
| `ncr` | Network - Connector role |
| `ncp` | Network - Connector platform configuration |
| `npr` | Network - Peer |
| `nen` | Network - External node |
| `idl` | Policy manager - Identity list |
| `ilv` | Policy manager - Identity list version |
| `ilm` | Policy manager - Identity list member |
| `pma` | Policy manager - Action |
| `pme` | Policy manager - Evidence |
| `pmt` | Policy manager - Attestation |
| `pmi` | Policy manager - Identity |
| `pmv` | Policy manager - Verification method |
| `pmn` | Policy manager - Notification method |
| `pmd` | Policy manager - Policy deployment |
| `pdv` | Policy manager - Policy deployment version |
| `pmc` | Policy manager - Policy decision |
| `pmk` | Policy manager - Task |
| `pev` | Policy manager - Event |
| `pmx` | Policy manager - Connector |
| `pcb` | Policy manager - Callback |
| `pvd` | Provider manager - Deployment |
| `ans` | Artifact registry - Namespace |

## KIDReference[​](./index.md#kidreference "Direct link to KIDReference")

A reference to another object.

On input when creating, or updating, the object you can supply a string name of the reference object.

On output, this will always be resolved to the unique Kaleido ID of the referred object.

## UUID[​](./index.md#uuid "Direct link to UUID")

A UUID is a globally unique identifiers of the format `d100892b-8aa6-426f-93c6-040976442b90`. Some components in the Kaleido platform use generated V4 UUIDs to identify objects, including in Hyperledger FireFly.

## FFTime[​](./index.md#fftime "Direct link to FFTime")

Times are serialized to JSON on the API in RFC 3339 / ISO 8601 nanosecond UTC time for example `2022-05-05T21:19:27.454767543Z`.

Note that JavaScript can parse this format happily into millisecond time with `Date.parse()`.

Times are persisted as a nanosecond resolution timestamps in the database.

On input, and in queries, times can be parsed from RFC3339, or unix timestamps (second, millisecond or nanosecond resolution).

## FFBigInt[​](./index.md#ffbigint "Direct link to FFBigInt")

Large integers of up to 256bits in size are common in blockchain, and handled in the platform.

In JSON output payloads they are serialized as strings (with base 10).

On input you can provide JSON string (string with an `0x` prefix are parsed at base 16), or a JSON number.

> Be careful when using JSON numbers, that the largest number that is safe to transfer using a JSON number is 2^53 - 1.

## JSONAny[​](./index.md#jsonany "Direct link to JSONAny")

Any JSON type. An `object`, `array`, `string`, `number`, `boolean` or `null`.

## JSONObject[​](./index.md#jsonobject "Direct link to JSONObject")

Any JSON Object. Must be an object, rather than an array or a simple type.
