---
title: "Features"
source: https://docs.kaleido.io/software/administration/configuration/features
scraped_at: 2026-07-24T12:51:32.536Z
---

# Features

Configure features for the Kaleido Platform.

---

### Chain Infrastructure - Paladin[​](./index.md#chain-infrastructure---paladin "Direct link to Chain Infrastructure - Paladin")

Enable Paladin features to allow for creating Paladin services for your chain infrastructure:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - feature/paladin
```

### Chain Infrastructure - Remote Node Peering[​](./index.md#chain-infrastructure---remote-node-peering "Direct link to Chain Infrastructure - Remote Node Peering")

Enable peer-to-peer network connectivity between your platform instances for Besu (and Paladin if enabled):

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - feature/remote-peers
```

Note that the `networkpolicies` option is strongly recommended to be enabled when using this feature. See [Network policies](../network-policies/index.md) for more details.

Please contact Kaleido support to consult on this feature. More networking and infrastructure documentation will be available in the future.

### Web3 Middleware - FireFly V2 Workflow Engine[​](./index.md#web3-middleware---firefly-v2-workflow-engine "Direct link to Web3 Middleware - FireFly V2 Workflow Engine")

Enable FireFly V2 features to allow for creating workflow engine and EVM connector services integrating with key management and advanced policies:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - feature/v2-middleware
```

### Digital Assets - Custody[​](./index.md#digital-assets---custody "Direct link to Digital Assets - Custody")

Enable Custody features to allow for managing wallets on top of your tokenized assets, and enable business users to safely perform operations on your assets.

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  features:    additional:      - feature/v2-middleware  # required for custody      - feature/custody
```
