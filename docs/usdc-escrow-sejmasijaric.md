# Two-party Circle USDC escrow — @sejmasijaric

## README-ready subsection

`UsdcEscrow_sejmasijaric` holds Circle USDC for a seller. The buyer first approves
the contract, then calls `deposit(seller, arbiter, amount, deadline)`. Either the
buyer or arbiter can release the active escrow to the seller. Once the deadline
is reached, the buyer can instead refund it. The first successful release or
refund finalizes the escrow and prevents any second payout.

USDC has six decimals: `1 USDC = 1_000_000` base units.

## Files

- `contracts/UsdcEscrow_sejmasijaric.sol` — escrow state and token transfers
- `contracts/mocks/MockUsdc_sejmasijaric.sol` — isolated six-decimal test token
- `ignition/modules/UsdcEscrow_sejmasijaric.ts` — deployment module defaulting to Circle Sepolia USDC
- `test/usdc_escrow_sejmasijaric.test.ts` — happy paths, authorization, timing, and double-finalization tests
- `scripts/usdc-escrow-sejmasijaric.ts` — reproducible Sepolia approve/deposit/release demo

## Trust and timeout model

- The buyer chooses the seller and arbiter for each escrow.
- Buyer and arbiter may release; only the buyer may refund.
- The deadline enables refund. It does not disable release, so after the deadline
  the first valid `release` or `refund` transaction to execute wins.
- State changes precede external token transfers, and mutating functions use a
  reentrancy guard.
- This implementation is intended for standard Circle USDC. It does not account
  for fee-on-transfer or rebasing tokens.

## Local verification

```bash
npx hardhat compile
npx hardhat test test/usdc_escrow_sejmasijaric.test.ts
npx hardhat test
npm run slither
```

## Sepolia deployment

Circle USDC: `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`

Deployed escrow: [`0x9A5e5F24621B89Ba0950F95C932A560b47dc2632`](https://sepolia.etherscan.io/address/0x9A5e5F24621B89Ba0950F95C932A560b47dc2632)

```bash
npx hardhat ignition deploy ignition/modules/UsdcEscrow_sejmasijaric.ts \
  --network sepolia --verify --deployment-id usdc-escrow-sejmasijaric-sepolia
```

The live script reads the contributor wallet from a macOS Keychain entry. It
requires all contract and participant addresses at runtime, avoiding hardcoded
wallet addresses. `EXPECTED_BUYER_ADDRESS` can optionally guard against using
the wrong Keychain wallet. The script approves one USDC by default, deposits
it, and releases the new escrow as the buyer.

```bash
ESCROW_ADDRESS=<DEPLOYED_ESCROW> \
USDC_ADDRESS=<USDC_TOKEN> \
SELLER_ADDRESS=<SELLER> \
ARBITER_ADDRESS=<ARBITER> \
EXPECTED_BUYER_ADDRESS=<BUYER> \
npx ts-node scripts/usdc-escrow-sejmasijaric.ts
```

Live escrow id `0` demonstrated the complete flow with 1 USDC:

- Deposit: [`0xbcf3b3c73f2395c780890b21b18325977761a9a1c5f0eab87373cfcc31b4c0f6`](https://sepolia.etherscan.io/tx/0xbcf3b3c73f2395c780890b21b18325977761a9a1c5f0eab87373cfcc31b4c0f6)
- Release: [`0x5fd7a013fa66add0bad86c3425e60d386b0ccf284b16123249871483eebdf44a`](https://sepolia.etherscan.io/tx/0x5fd7a013fa66add0bad86c3425e60d386b0ccf284b16123249871483eebdf44a)
- Final status: `Released`; seller received 1 USDC

## Production considerations

This is a teaching/testnet contract, not an audited production escrow. A
production version should define dispute procedures, consider a separate
post-deadline release policy, support cancellation/error recovery, and undergo
independent security and legal review.
