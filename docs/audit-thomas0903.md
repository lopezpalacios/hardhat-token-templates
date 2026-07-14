# Security audit — @thomas0903

Date: 2026-07-14
Scope: repository contracts at branch `codex/issue-6-thomas0903`, with emphasis
on `contracts/Token_thomas0903.sol`.

## Recommendation

**GO for the Sepolia demonstration. NO-GO for mainnet as currently
configured.** The new capped token has no unresolved high- or medium-severity
findings and its cap and access controls are covered by tests. Mainnet use would
require production governance decisions, including multisig ownership and the
CMTAT controls described below.

## Verification performed

- `npx hardhat compile`: passed (80 Solidity files).
- `npx hardhat test`: passed (13 tests on the post-revert baseline).
- `npx tsc --noEmit`: passed.
- `npm run slither`: completed over 106 contracts with 101 detectors.
- Dependency review: no `package.json` or `package-lock.json` changes; OpenZeppelin
  5.4.0, CMTAT 3.0.0, Hardhat 2.28.6, and TypeScript 5.6.3 remain installed.
- Secret scan: no private key value is stored in the files added for this work.
  Scripts read `PRIVATE_KEY` only from the runtime environment.

## Findings

### High severity

None.

### Medium severity

None.

### Low / informational

#### SLITHER-01 — unrelated baseline naming-convention finding

Slither reports the pre-existing baseline contract `Token_lopezpalacios` as not
using CapWords naming. This finding is outside the Thomas-scoped files in this
cleanup branch and has no impact on `TokenThomas0903`. **Status: documented
baseline finding; not modified to preserve contributor ownership boundaries.**

## Manual checklist

### TokenThomas0903

- [x] Permanent cap: `ERC20Capped` rejects constructor supply or later minting
  above `cap()`.
- [x] Mint access control: only `owner()` can mint; unauthorized calls are
  covered by an OpenZeppelin custom-error assertion.
- [x] Holder operations: transfers and holder burns use standard OpenZeppelin
  implementations.
- [x] Initial supply: minted once to the configured owner and checked against
  the cap during construction.
- [x] Dependencies: established OpenZeppelin v5 implementations are reused;
  no custom balance accounting was introduced.
- [ ] Production ownership: the Sepolia deployment uses one dedicated EOA.
  Transfer ownership to a multisig before any production use.

### Existing ERC-20 / NFT templates

- [x] `MyERC20` owner-only mint is tested, but supply is intentionally
  unbounded; applications requiring a ceiling should use `TokenThomas0903`.
- [x] `MyNFT` mint and burn access controls are tested.
- [ ] `MyNFT.setBaseURI` lets the owner change metadata after minting. This is
  acceptable for the demonstration but must be disclosed or removed/frozen for
  immutable production metadata.

### CMTAT template

- [ ] The template admin is a single EOA; production administration should use
  a multisig.
- [ ] MINTER, PAUSER, ENFORCER, and other operational roles are not split in the
  demonstration deployment.
- [ ] RuleEngine, SnapshotEngine, and DocumentEngine default to zero addresses.
  A RuleEngine is required when KYC or transfer restrictions apply.
- [ ] Demonstration terms contain no production legal-document hash or URI.
- [x] Decimals remain fixed at 0 as required by the CMTAT specification.
- [x] The forwarder remains the zero address while gasless execution is unused.

## Residual risks

- A compromised owner key can mint up to the remaining cap and manage any
  other Ownable controls. The cap limits supply inflation but does not replace
  secure governance.
- Testnet contract behavior and public explorer verification do not constitute
  a legal or financial review.
- The shared Sepolia CMTAT workflow still depends on the shared administrator
  granting the required role to `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`.
