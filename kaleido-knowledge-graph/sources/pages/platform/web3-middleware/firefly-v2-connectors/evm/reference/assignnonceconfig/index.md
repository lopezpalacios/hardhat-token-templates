---
title: "Assign Nonce Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/assignnonceconfig
scraped_at: 2026-07-23T15:55:14.881Z
---

# Assign Nonce Config

### Example[​](./index.md#example "Direct link to Example")

```
{    "previousTxnsCondition": "requireSubmitted"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `previousTxnsCondition` | Controls what state previous transactions from the same signing address and same chainID must be in before assigning a nonce to the current transaction. Options: requireNonce (require all previous transactions to have nonce assigned - default), requireCompleted (require all previous transactions to have been completed), requireSigned (require all previous transactions to have been signed), requireSubmitted (require all previous transactions to have been submitted). | `AssignNonceRequirePreviousTxns` |
