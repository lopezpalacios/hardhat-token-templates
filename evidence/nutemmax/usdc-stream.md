# Evidence — linear USDC stream

## Contract

Circle Sepolia USDC:

```text
0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238
```

Stream contract:

```text
0x6FB1c216b462b079641b7443441787199Dd55C98
```

Deployment tx:

```text
0x7e72c4f996f4129cb6a0530b928d1294b797b897fc3ad74bece5ab1328994049
```

## Test run

```bash
npx hardhat test test/usdc_stream_nutemmax.test.ts
```

Expected:

```text
UsdcStream_nutemmax
  create stream and escrow USDC
  withdraw vested USDC
  cancel and split vested/unvested USDC
  revert paths
```

## Sepolia demo

Use a short 10-minute stream.

| Step | Tx |
|---|---|
| Approve 1 USDC to stream contract | [`0x37d474088f9138a4c0efb8b66f21f6b61d6074ea8f119fdae71faacfa3f76f45`](https://sepolia.etherscan.io/tx/0x37d474088f9138a4c0efb8b66f21f6b61d6074ea8f119fdae71faacfa3f76f45) |
| Create stream id `0` | [`0x18440f71234a4611cfb76d95adb7f575d3d7eef50e0570d7edda5e8c32b69c8b`](https://sepolia.etherscan.io/tx/0x18440f71234a4611cfb76d95adb7f575d3d7eef50e0570d7edda5e8c32b69c8b) |
| Withdraw mid-stream | [`0x322bf50edc55bac9ae8e4a2c13b3733970f69cb1b141b88a61b29c36eb44d631`](https://sepolia.etherscan.io/tx/0x322bf50edc55bac9ae8e4a2c13b3733970f69cb1b141b88a61b29c36eb44d631) |
| Optional cancel | Not run |

## Final state

| Field | Value |
|---|---|
| Payer | `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094` |
| Payee | `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094` |
| Stream ID | `0` |
| Total amount | `1.0 USDC` |
| Token | Circle Sepolia USDC, 6 decimals |
| Amount withdrawn mid-stream | `0.18 USDC` |
| Final status | Active after first withdrawal |
