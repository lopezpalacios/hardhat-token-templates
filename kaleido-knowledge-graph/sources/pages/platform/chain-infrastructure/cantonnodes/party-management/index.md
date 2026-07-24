---
title: "Party Management"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/party-management
scraped_at: 2026-07-23T16:09:10.363Z
---

# Party Management

Canton parties are the entities that interact with the DAML ledger on a Canton participant node. Each party represents a distinct identity that can deploy contracts, submit transactions, and manage state on the network.

There are two types of parties:

- **Local parties** use the same signing key as the participant node. A participant node can host many local parties, which all sign transactions with the same key for the participant node. This is made evident by the fact that the party ID string contains the same fingerprint hexadecimal string as the participant node's identity party ID.
- **External parties** use a signing key managed outside the participant node. Each external party has their own dedicated signing key that is used to sign transactions submitted to the participant node. The node is not involved in signing the transaction. An external party's ID contains a unique fingerprint hexadecimal string.

The **Parties** dashboard is accessible from the participant node side navigation and allows you to view all parties hosted on the node and allocate new ones.

### Viewing Existing Parties[​](./index.md#viewing-existing-parties "Direct link to Viewing Existing Parties")

Navigate to the **Parties** page from the participant node sidebar to see all parties currently allocated on the node.

[![Parties dashboard](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-party-dashboard-77f0405b6c9c33ccb487eb705a233741.png)](https://docs.kaleido.io/platform/assets/files/canton-party-dashboard-77f0405b6c9c33ccb487eb705a233741.png/)

The parties table displays the following columns:

- **Name** — the human-readable party hint
- **ID** — the full party identifier on the network
- **Key** — links to the corresponding signing key in the Key Manager service
- **Type** — "Local" or "External" based on the type of party

### Allocating a New Party[​](./index.md#allocating-a-new-party "Direct link to Allocating a New Party")

To allocate a new party on the participant node, click the **Allocate party** button on the Parties dashboard.

[![Allocate party form](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-allocate-party-bc0e193ad7f7fac86a5634fe3acea9ea.png)](https://docs.kaleido.io/platform/assets/files/canton-allocate-party-bc0e193ad7f7fac86a5634fe3acea9ea.png/)

The allocate party form has the following fields:

- **Name** (required) — the party hint, used as a human-readable identifier for the party. The format must follow `<organization>-<function>-<enumerator>`, e.g. `myCompany-myWallet-1`. This value becomes part of the party ID and cannot be changed after creation.
- **Synchronizer** (required) — select from the list of synchronizers connected to this participant node. The party will be registered on the selected synchronizer.
- **External party** (checkbox) — when checked, the party will use a signing key managed outside the participant node rather than the node's own identity key.
- **Key** (required when External party is checked) — select a key from the Key Manager service. The key must have a `canton_fingerprint` public identifier.

Click **Allocate party** to complete the allocation. The new party will appear in the parties table immediately.

### Party Onboarding using API[​](./index.md#party-onboarding-using-api "Direct link to Party Onboarding using API")

For advanced use cases — such as onboarding external parties programmatically or integrating with CI/CD pipelines — you can use the Canton JSON Ledger API directly. The official Digital Asset documentation provides a step-by-step tutorial:

- [Onboard External Party](https://docs.digitalasset.com/build/3.5/tutorials/app-dev/external_signing_onboarding_lapi.html)
- [External Signing](https://docs.digitalasset.com/build/3.5/tutorials/app-dev/external_signing_overview.html)
