# Linear USDC payment stream

`UsdcStream_nutemmax` escrows Circle Sepolia USDC and releases it linearly over time.

## README-ready subsection

`UsdcStream_nutemmax` is a Sablier-style payment stream for Circle USDC on Ethereum Sepolia. A payer approves USDC, creates a stream, and the contract escrows the full amount. The payee can pull only the amount vested so far. The payer can cancel an active stream; vested funds go to the payee and unvested funds return to the payer.

USDC has six decimals: `1 USDC = 1_000_000` base units.

| Function | Access | Effect |
|---|---|---|
| `createStream(payee, totalAmount, startTime, endTime)` | payer | escrow approved USDC and start a linear stream |
| `withdraw(streamId)` | payee only | transfer currently vested, unwithdrawn USDC |
| `cancelStream(streamId)` | payer only | pay vested remainder to payee and refund unvested amount to payer |
| `vestedAmount(streamId)` | view | total amount vested at current block time |
| `withdrawableAmount(streamId)` | view | vested amount minus already withdrawn amount |

## Contract behavior

For a stream of `10 USDC` over `10 minutes`:

- after `0 minutes`, `0 USDC` is withdrawable
- after `5 minutes`, about `5 USDC` is vested
- after `10 minutes`, the full `10 USDC` is vested

Withdrawals are pull-based. The payee calls `withdraw(streamId)` when they want to receive vested funds. The contract does not push funds automatically.

Cancellation is payer-controlled. At cancellation time:

```text
vested amount -> payee
unvested amount -> payer
```

## Files

- `contracts/UsdcStream_nutemmax.sol`
- `contracts/mocks/MockUsdc_nutemmax.sol`
- `ignition/modules/UsdcStream_nutemmax.ts`
- `test/usdc_stream_nutemmax.test.ts`
- `scripts/usdc-stream-nutemmax.ts`
- `evidence/nutemmax/usdc-stream.md`

## Sepolia deployment

Circle Sepolia USDC:

```text
0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238
```

Live stream contract:

```text
0x6FB1c216b462b079641b7443441787199Dd55C98
```

Deployment tx:

```text
0x7e72c4f996f4129cb6a0530b928d1294b797b897fc3ad74bece5ab1328994049
```

Deployment command:

```bash
SEPOLIA_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com" \
PRIVATE_KEY="$(security find-generic-password -s eth-deployer -w)" \
npx hardhat ignition deploy ignition/modules/UsdcStream_nutemmax.ts \
  --network sepolia \
  --deployment-id usdc-stream-nutemmax-sepolia
```

## Live 10-minute stream demo

Get test USDC first:

1. Go to <https://faucet.circle.com/>.
2. Select Ethereum Sepolia.
3. Send USDC to the deployer wallet.
4. Confirm on Sepolia Etherscan:
   <https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238>

Create a short stream:

```bash
USDC_STREAM_ADDRESS="<DEPLOYED_STREAM_CONTRACT>" \
USDC_STREAM_PAYEE="<PAYEE_WALLET>" \
USDC_STREAM_AMOUNT="1" \
USDC_STREAM_DURATION_SECONDS="600" \
SEPOLIA_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com" \
PRIVATE_KEY="$(security find-generic-password -s eth-deployer -w)" \
npx ts-node scripts/usdc-stream-nutemmax.ts create
```

Wait until the stream has started and some time has elapsed. Then withdraw:

```bash
USDC_STREAM_ADDRESS="<DEPLOYED_STREAM_CONTRACT>" \
USDC_STREAM_ID="0" \
SEPOLIA_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com" \
PRIVATE_KEY="$(security find-generic-password -s eth-deployer -w)" \
npx ts-node scripts/usdc-stream-nutemmax.ts withdraw
```

Read stream status:

```bash
USDC_STREAM_ADDRESS="<DEPLOYED_STREAM_CONTRACT>" \
USDC_STREAM_ID="0" \
SEPOLIA_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com" \
npx ts-node scripts/usdc-stream-nutemmax.ts status
```

Cancel if needed:

```bash
USDC_STREAM_ADDRESS="<DEPLOYED_STREAM_CONTRACT>" \
USDC_STREAM_ID="0" \
SEPOLIA_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com" \
PRIVATE_KEY="$(security find-generic-password -s eth-deployer -w)" \
npx ts-node scripts/usdc-stream-nutemmax.ts cancel
```

## Tests

```bash
npx hardhat test test/usdc_stream_nutemmax.test.ts
```

Covered cases:

- create stream and escrow USDC
- payee withdraws vested amount
- payee withdraws final amount after end
- payer cancels and splits vested/unvested funds
- no vested amount reverts
- non-payee withdraw reverts
- stranger cancel reverts
- invalid inputs revert
- unknown or cancelled stream operations revert

## Notes

- The stream uses block timestamps, so exact withdrawal amounts can vary slightly by block time.
- This is a demo contract for standard USDC-style ERC-20 behavior.
- It does not support fee-on-transfer tokens.
- It does not auto-withdraw; the payee must call `withdraw`.
