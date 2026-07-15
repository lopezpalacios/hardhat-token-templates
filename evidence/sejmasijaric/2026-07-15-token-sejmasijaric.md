# Evidence — Token_sejmasijaric (LOY) — 2026-07-15

Contract: [`Token_sejmasijaric`](contracts/Token_sejmasijaric.sol)
Deployed (Sepolia): [`0x8EC4F68Da971b1B1787810ab62773C27741F9E57`](https://sepolia.etherscan.io/address/0x8EC4F68Da971b1B1787810ab62773C27741F9E57)

## Summary
- Standard ERC-20 (OpenZeppelin) with a loyalty twist: any transfer with `value > 100` tokens mints `1` reward token to the *sender*.
- Constructor minted the full `initialSupply` to the `owner` (deployer) at deployment.
- Verified on Etherscan (source + ABI published).

## Tests executed
- `test/tokens.test.ts` includes:
  - Happy path: transfer > 100 triggers reward mint
  - Access-control: `mint()` only allowed to owner (non-owner revert tested)
- Local run: `npx hardhat test` → 5 passing tests (includes MyERC20, MyNFT, CMTAT, Token_sejmasijaric checks).

## Slither / audit
- `docs/audit-sejmasijaric.md` (repo) contains the triaged Slither output.
- Slither run showed only low/informational findings (naming convention; unrelated uninitialized local in another token). No HIGH findings affecting `Token_sejmasijaric`.

## How to reproduce (quick)

```bash
cd /path/to/hardhat-token-templates
# run tests
npx hardhat test

# verify the deployed contract on Sepolia
# (Etherscan shows source + ABI once verified)
```

## Run a short live check via Hardhat console (Sepolia)

```bash
npx hardhat console --network sepolia
# then inside console
const token = await ethers.getContractAt('Token_sejmasijaric', '0x8EC4F68Da971b1B1787810ab62773C27741F9E57');
const deployer = '0xe993508070eb1ea74f88dbe5a99e6e2d5f1e6625';
console.log('deployer balance (LOY):', ethers.formatEther(await token.balanceOf(deployer)));
// send >100 tokens from deployer to another address (requires the deployer key loaded in your .env)
await token.transfer('<RECIPIENT>', ethers.parseEther('101'));
```

## Notes and next actions
- Recommended: consider adding a reward toggle / cap and an event when a reward is minted (see `docs/audit-sejmasijaric.md`).
- PR branch: `feat/loyalty-token-sejmasijaric` — open the PR to run full CI if not already done.

