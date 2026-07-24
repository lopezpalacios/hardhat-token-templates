---
title: "Upgradable smart contracts"
source: https://docs.kaleido.io/platform/web3-middleware/smart-contract-management/upgradeable-smart-contract
scraped_at: 2026-07-23T15:56:00.559Z
---

# Upgradable smart contracts

Upgradable smart contracts allow a developer to make changes to smart contract code after deployment. Traditionally, smart contracts are immutable and cannot be modified once deployed, but upgradable smart contracts offer a more flexible and adaptable solution to blockchain development. With upgradable smart contracts, developers can add new features, fix bugs, and address security vulnerabilities without having to create a new contract and migrate all the data over.

This works by using a proxy contract that is deployed in addition to the implementation contract. The proxy contract holds the address of the implementation contract. Any transactions target the proxy contract and are delegated to the implementation contract. This means that the transaction can use code from the implementation contract but is executed in the existing storage context of the proxy. The advantage of this is that smart contract upgrades can be performed without having to change the address that callers target and without having to redeploy the entire application as the existing contract state is preserved. All that is required is for a new implementation contract to be deployed, and its address provided to the proxy contract.

Kaleido supports deployment and upgrade of smart contracts including the most adopted standards, namely:

- UUPS (upgradable proxy pattern standard) - [ERC 1822](https://eips.ethereum.org/EIPS/eip-1822)
- Transparent proxy pattern
- Beacon proxy pattern

The differences between the three standards are around how upgradability is handled. In general, UUPS is recommended over transparent for security reasons. For UUPS, the upgrade logic is handled by the implementation contract while for transparent the upgrade logic is handled by the proxy contract. Because of this, the transparent standard requires an additional admin contract which makes it more complex. The beacon proxy on the other hand allows you to have multiple proxies all pointing at the same implementation via a beacon contract. You can then upgrade the implementation that the beacon points to, which upgrades all of the proxies in a single transaction. The beacon standard is ideal when you need multiple deployments of the same upgradable contract that are tightly coupled to each other and can't be upgraded independently.

Note that in order to be upgraded, a contract must be deployed as an upgradable contract with a proxy in the first instance. It is not possible to retrofit upgradability to an existing contract deployment. The contract must also be [written in a specific way](https://docs.openzeppelin.com/upgrades-plugins/writing-upgradeable) to be safe to use an an upgradable contract.

Explore the following recipes on upgradeable smart contracts to learn more:

- [UUPS upgradable smart contracts](../../../using-the-platform/recipes/upgradeable-smart-contracts/uups/index.md)
- [Beacon Proxy upgradable smart contracts](../../../using-the-platform/recipes/upgradeable-smart-contracts/beacon-proxy/index.md)
