# Chainlink CCIP: Ethereum Sepolia to Base Sepolia

Issue: [#31](https://github.com/lopezpalacios/hardhat-token-templates/issues/31)

## Delivered message

This is one completed live Chainlink CCIP v1.6 programmable token transfer. It
sent the UTF-8 payload `Cross-chain settlement receipt` and `0.01 CCIP-BnM`
from Ethereum Sepolia to Base Sepolia, paying the dynamically quoted fee in
LINK.

| Evidence | Value |
|---|---|
| CCIP message ID | `0xf80d8adee6f1bff9d5b53931dd67c737fe469cb173f5e66d9843573f087bba40` |
| CCIP Explorer | [Delivered / SUCCESS](https://ccip.chain.link/msg/0xf80d8adee6f1bff9d5b53931dd67c737fe469cb173f5e66d9843573f087bba40) |
| Source `ccipSend` | [Sepolia tx `0x95e38e…c9a1`](https://sepolia.etherscan.io/tx/0x95e38e73a7cacc81d69ade35b1e48cc23037a709970838b3036e07e22f38c9a1) |
| Destination delivery | [Base Sepolia tx `0xadd43f…b47c`](https://sepolia.basescan.org/tx/0xadd43ff2ccd6f788cb5db799ce25a5f8f43c99c04803bff314900c98f253b47c) |
| Sender | [`0xa0fBf6…4122` on Sepolia](https://sepolia.etherscan.io/address/0xa0fBf6c6c0116A39e6E6C596b9f95dc1ddCc4122) |
| Receiver | [`0x66a9e4…4Eb8` on Base Sepolia](https://sepolia.basescan.org/address/0x66a9e491ADC12C8B238689B306733Af23AD94Eb8) |

The source receipt succeeded in Sepolia block `11311669`. The destination
receipt succeeded in Base Sepolia block `44385050`. Chainlink's message API
links those receipts to sequence number `8942`, reports status `SUCCESS`, and
records delivery from `2026-07-20T08:47:36Z` to `2026-07-20T09:06:28Z`.

## Route and contract configuration

- Source chain ID / selector: `11155111` /
  `16015286601757825753`.
- Destination chain ID / selector: `84532` /
  `10344971235874465080`.
- Sepolia Router:
  `0x0BF3dE8c5D3e8A2B34D2BEeB17ABfCeBaf363A59`.
- v1.6.0 Sepolia OnRamp:
  `0x23a5084Fa78104F3DF11C63Ae59fcac4f6AD9DeE`.
- v1.6.0 Base Sepolia OffRamp:
  `0xF4EbCC2c077d3939434C7Ab0572660c5A45e4df5`.
- Fee token / amount: Sepolia LINK
  `0x779877A7B0D9E8603169DdbD7836e478b4624789`,
  `54706653392070984` juels.
- Source / destination CCIP-BnM:
  `0xFd57b4ddBf88a4e07fF4e34C487b99af2Fe82a05` /
  `0x88A2d74F47a237a62e7A51cdDa67270CE381555e`.
- Token amount: `10000000000000000` base units (`0.01 CCIP-BnM`).
- Destination execution gas limit: `200000`; out-of-order execution was
  allowed.

The repository implementation is in
[`CCIPSender_thomas0903.sol`](../../contracts/ccip/CCIPSender_thomas0903.sol)
and
[`CCIPReceiver_thomas0903.sol`](../../contracts/ccip/CCIPReceiver_thomas0903.sol).
The sender quotes the Router fee, approves LINK and CCIP-BnM, calls
`ccipSend`, and emits the returned message ID. The receiver accepts calls only
from its configured Router and additionally checks the source selector,
allowlisted sender, delivered token, non-empty payload, and message replay.

## Sepolia-to-OP lane finding and Base fallback

The first route choice was Ethereum Sepolia to OP Sepolia. At the time of the
experiment, Chainlink's Directory still exposed that testnet lane through the
legacy v1.5.0 ramp path. The observed OP message reached the commit stage but
could not cross the legacy CommitStore-to-upgraded-RMN boundary during the
testnet migration. This is a lane-specific testnet infrastructure finding, not
evidence that OP Sepolia, CCIP, or the application contract is generally
broken.

The experiment therefore moved to Ethereum Sepolia to Base Sepolia. Its
current path used the v1.6.0 OnRamp/OffRamp and RMNRemote generation. The
`SUCCESS` message above proves that this replacement lane completed both the
source `ccipSend` and destination delivery.

## Independent recheck

On 2026-07-24, the evidence was checked again without sending another
transaction:

- `https://api.ccip.chain.link/v2/messages/<messageId>` returned
  `status: SUCCESS`, `version: 1.6.0`, both hashes above, and the same sender,
  receiver, selectors, token amount, payload, and ramps.
- `eth_getTransactionReceipt` returned status `1` for both hashes on chain IDs
  `11155111` and `84532`.
- `eth_getCode` returned non-empty code for both deployed application
  contracts.

The chain receipts are the authoritative execution proof; the CCIP Explorer
is the cross-chain index that connects them by message ID. A later, separate
message beginning `0x1857c592…` was not complete in the experiment's local
record and is deliberately not used as evidence here.
