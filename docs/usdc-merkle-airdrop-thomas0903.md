# USDC Merkle airdrop — @thomas0903

## Design

`UsdcMerkleAirdrop` distributes Circle's official Ethereum Sepolia USDC from
one immutable Merkle root. Each leaf commits to `(index, account, amount)` and
is double-hashed with `keccak256(keccak256(abi.encode(...)))`. Internal nodes
are sorted-pair Keccak hashes. The builder promotes an unpaired node unchanged
when a tree level has an odd number of nodes, so the same script supports two
recipients or larger future lists.

The contract stores the root and a fixed total allocation, not the recipient
list. OpenZeppelin `BitMaps` packs claimed indices into 256-bit buckets. A
claim is permissionless: a relayer can submit a recipient's proof, while
`SafeERC20` transfers the allocation directly to the committed account.

## Current demo allocation

The committed artifact is
[`scripts/data/usdc-claims-thomas0903.proofs.json`](../scripts/data/usdc-claims-thomas0903.proofs.json):

| Index | Recipient | Allocation |
|---:|---|---:|
| 0 | `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36` (Thomas deployer) | 1 USDC |
| 1 | `0xcBED6E8a9971baF761992cCC25f664875C1Ead52` (Marius deployer) | 1 USDC |

Merkle root:

```text
0x51c2cc12e77a397f6091eae3f69f9ed5c5831959a0504cc2299fdae1ed138568
```

Total allocation: `2_000_000` base units (`2 USDC`).

Official token: [`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238), with 6 decimals.

## Sepolia execution

The distributor was deployed without Etherscan source upload using the unique
Ignition deployment ID `usdc-merkle-airdrop-thomas0903-sepolia`:

- Contract: [`0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE`](https://sepolia.etherscan.io/address/0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE)
- Deployment transaction: [`0x57b725fa9080fa9b5e8f1565f44d517be6270a1462e9f689af6fe238efc1485f`](https://sepolia.etherscan.io/tx/0x57b725fa9080fa9b5e8f1565f44d517be6270a1462e9f689af6fe238efc1485f)
- Funding transaction (2 USDC): [`0x9e2c03fc2280ff71604761da506a4a2577b8e67a86b672f07ade3a91792e6075`](https://sepolia.etherscan.io/tx/0x9e2c03fc2280ff71604761da506a4a2577b8e67a86b672f07ade3a91792e6075)
- Claim index 0 (Thomas, 1 USDC): [`0x3f70051879d2420002e3b391f6b2b689d8dcb0857171ba9e2ac2c7410acfcb36`](https://sepolia.etherscan.io/tx/0x3f70051879d2420002e3b391f6b2b689d8dcb0857171ba9e2ac2c7410acfcb36)
- Claim index 1 (Marius, 1 USDC): [`0xc3a7a7bb2635ef3d90a732fd671999921d630fe6e0a180780e32300e3b6d9990`](https://sepolia.etherscan.io/tx/0xc3a7a7bb2635ef3d90a732fd671999921d630fe6e0a180780e32300e3b6d9990)

Final read-only verification: `claimedAmount = 2_000_000`, both bitmap bits
are set, distributor balance is `0.0` USDC, Thomas has `19.0` USDC remaining,
and Marius received `1.0` USDC.

## Five-recipient follow-up experiment

The generic builder was exercised again with five documented Sepolia wallets,
allocating `0.01 USDC` to each (`50_000` base units total). This uses a new
root and a separate distributor because roots and allocation bounds are
immutable.

Artifact: [`scripts/data/usdc-claims-thomas0903-multi.proofs.json`](../scripts/data/usdc-claims-thomas0903-multi.proofs.json)

| Index | Recipient | Allocation |
|---:|---|---:|
| 0 | `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36` (Thomas deployer) | 0.01 USDC |
| 1 | `0xcBED6E8a9971baF761992cCC25f664875C1Ead52` (Marius) | 0.01 USDC |
| 2 | `0x8c7640fc5AdfFd57D4d24523A3566914444Af473` (Thomas MetaMask) | 0.01 USDC |
| 3 | `0x092E95E1c987fF29129Aa2De9AC086447147Ecd3` (Sejma) | 0.01 USDC |
| 4 | `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094` (Nutemmax) | 0.01 USDC |

Merkle root:

```text
0x66c1c54169fca246a74cae1259ad833dd6189f5f73ddcca76c8550f928b1ead3
```

Live distributor: [`0x57ed466a6e778e878628FcA525B0fC26F70820bb`](https://sepolia.etherscan.io/address/0x57ed466a6e778e878628FcA525B0fC26F70820bb)

- Deployment transaction: [`0x201ba4ff3205275ec78a5846f521294c9dacdbe899ee25cc982133ba8a531cda`](https://sepolia.etherscan.io/tx/0x201ba4ff3205275ec78a5846f521294c9dacdbe899ee25cc982133ba8a531cda)
- Funding transaction (0.05 USDC): [`0xbc0328ad43b5199b63e1ce3def87c2f0347659a2c506488acb9532d9aca30450`](https://sepolia.etherscan.io/tx/0xbc0328ad43b5199b63e1ce3def87c2f0347659a2c506488acb9532d9aca30450)
- Claim index 0: [`0x6fa41c4e57195777d5734832d2fe2bc5fab8248737c605f9dbd524415a270c7c`](https://sepolia.etherscan.io/tx/0x6fa41c4e57195777d5734832d2fe2bc5fab8248737c605f9dbd524415a270c7c)
- Claim index 1: [`0x0d4c79393ec7382faa3b3668a3b00c7a9b72140f5e19378c0e27a393c8a48bb8`](https://sepolia.etherscan.io/tx/0x0d4c79393ec7382faa3b3668a3b00c7a9b72140f5e19378c0e27a393c8a48bb8)
- Claim index 2: [`0x04981d8fbac9f0a5acc337b0e4a7d14032adbae3fee5c47bd2555d39f644618d`](https://sepolia.etherscan.io/tx/0x04981d8fbac9f0a5acc337b0e4a7d14032adbae3fee5c47bd2555d39f644618d)
- Claim index 3: [`0x75d3130b5f62faf44ffbf541d35fcfbe04e68317fd9c98c69a6ebade281a330b`](https://sepolia.etherscan.io/tx/0x75d3130b5f62faf44ffbf541d35fcfbe04e68317fd9c98c69a6ebade281a330b)
- Claim index 4: [`0x2d048b95ac37efd6c77533a5a35c2a97b831fd8700f0f89ed62f7bb1d274b98f`](https://sepolia.etherscan.io/tx/0x2d048b95ac37efd6c77533a5a35c2a97b831fd8700f0f89ed62f7bb1d274b98f)

Final state: all five bitmap bits set, `claimedAmount = 50_000`, and the
distributor balance is `0` USDC. The deployer acted as the relayer for all
claims; recipients did not need Sepolia ETH.

## Build and verify locally

```bash
PATH="/opt/homebrew/opt/node@22/bin:$PATH" \
  npx ts-node scripts/build-usdc-merkle-thomas0903.ts
PATH="/opt/homebrew/opt/node@22/bin:$PATH" \
  npx hardhat test --grep UsdcMerkleAirdrop
```

Fund the deployed distributor with exactly `2_000_000` USDC before claiming.
The reproducible live interaction command is:

```bash
PRIVATE_KEY="$(security find-generic-password -s eth-deployer -a deployer -w)" \
  npx ts-node scripts/execute-usdc-merkle-airdrop-thomas0903.ts \
  0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE
```

## Security notes

- A bad proof, zero account/amount, reused index, or cumulative over-allocation
  reverts.
- The claimed bit is set before the external token transfer; a failed transfer
  reverts the entire transaction and rolls back the bit.
- The Merkle root and allocation are immutable. Correct the claim list by
  generating a new root and deploying a new distributor.
- This demonstration uses one EOA deployer. Production distributions should
  use a multisig or dedicated operational signer for funding and claims.
