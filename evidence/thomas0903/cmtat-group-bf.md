# CMTAT Group B+F experiment — thomas0903

Date: 2026-07-16

Issue: [#27](https://github.com/lopezpalacios/hardhat-token-templates/issues/27)

Shared Sepolia CMTAT: [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201)

Operator: `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`

Keychain-backed scratch signer: `0xbB1ea5D8ef8aedB8821ec230E153835c29862cD6`

## Safety boundary

`deactivateContract()` was never called on the shared Sepolia CMTAT. The script's shared-contract ABI deliberately omits that function. Deactivation was exercised after `pause()` on both a fresh in-process Hardhat deployment and a separate Thomas-owned Sepolia throwaway CMTAT at [`0x4B2c17A1084e1c920a90801263D087184bfB45b1`](https://sepolia.etherscan.io/address/0x4B2c17A1084e1c920a90801263D087184bfB45b1). A standalone CMTAT cannot be unpaused after deactivation: treat deactivation as irreversible.

The deployer and scratch signer are stored separately in macOS Keychain. No private key is printed, committed, or sourced from MetaMask.

## Read-only Sepolia preflight

The following state was verified on chain ID `11155111` before any live write:

| Check | Result |
|---|---|
| Contract bytecode | present |
| `paused()` | `false` |
| `deactivated()` | `false` |
| `trustedForwarder()` | `0x0000000000000000000000000000000000000000` |
| `isTrustedForwarder(operator)` | `false` |
| `isTrustedForwarder(address(0))` | `true` (exact immutable-address equality; zero cannot relay a transaction) |
| `documentEngine()` | zero address / disabled |
| Operator balance | `100` (CMTAT has 0 decimals) |
| Total supply | `600` |
| Operator `MINTER_ROLE` | `true` |
| Operator `PAUSER_ROLE` | initially `false`; verified `true` immediately before live writes |
| Operator `DOCUMENT_ROLE` | initially `false`; verified `true` immediately before live writes |
| Operator `DEFAULT_ADMIN_ROLE` | `false` — live grant/revoke cannot be performed by this signer |
| Admin role for MINTER/PAUSER/DOCUMENT | `DEFAULT_ADMIN_ROLE` (`0x00…00`) |

No shared-contract write is allowed by `scripts/cmtat-group-bf-thomas0903.ts` until the MINTER, PAUSER, and DOCUMENT preflights pass. The maintainer [confirmed the grants and declined `DEFAULT_ADMIN_ROLE`](https://github.com/lopezpalacios/hardhat-token-templates/issues/27#issuecomment-4982578626) because it could revoke other participants or brick the shared experiment. Consequently, all admin-only role lifecycle calls ran on the separate throwaway CMTAT where the Thomas deployer is admin.

## Completed local lifecycle experiment

Command (Node 22):

```bash
PATH="/opt/homebrew/opt/node@22/bin:$PATH" \
  CMTAT_EXPERIMENT_MODE=local \
  npx hardhat run scripts/cmtat-group-bf-thomas0903.ts --network hardhat
```

Assertions completed:

- `getRoleAdmin()` returned `DEFAULT_ADMIN_ROLE` for MINTER, PAUSER, and DOCUMENT.
- Granted MINTER to a distinct scratch signer, verified `hasRole`, minted `2`, revoked it, and captured `AccessControlUnauthorizedAccount` from an unauthorized mint static call.
- Regranted MINTER and called `renounceRole` from the role holder itself; final scratch MINTER state was `false`.
- `pause()` produced `paused() == true`; transfer static call reverted with `CMTAT_InvalidTransfer`.
- `unpause()` produced `paused() == false`; a transfer of `1` succeeded.
- `trustedForwarder()` was zero and every usable nonzero signer returned `false` from `isTrustedForwarder`, confirming ERC-2771 is disabled.
- Deployed `DocumentEngineThomas0903`, called `setDocumentEngine`, registered `cmtat-issue-27-thomas0903`, and verified its URI/hash/timestamp through CMTAT `getDocument` and its name through `getAllDocuments`.
- Captured `ExpectedPause` when attempting deactivation before pause.
- Paused the fresh local CMTAT, called `deactivateContract`, verified `deactivated() == true`, and captured `CMTAT_PauseModule_ContractIsDeactivated` from the attempted unpause.

The in-process transaction hashes are emitted in `RESULT_JSON` by the runner. They belong to an ephemeral Hardhat chain and are reproducible test evidence, not Sepolia transactions.

## Live Sepolia transactions and final state

The live runner used 0-decimal token amounts: `1` for the shared transfer and `2` for the throwaway mint.

| Feature | Contract | Action and transaction | Result |
|---|---|---|---|
| Scratch gas | EOA | Funded the Keychain scratch signer: [`0x5beb…eb6e`](https://sepolia.etherscan.io/tx/0x5beb8df40f1a557d7f59d7afd4da9c8dd7fa2ad1e2954e83c5f2c37dea00eb6e) | ✓ |
| `pause()` / `paused()` | Shared | Paused: [`0xbe0b…a1e3`](https://sepolia.etherscan.io/tx/0xbe0bf9113d5ea7b450501e88aa05807b1302384fd2853778d37be43aeb0aa1e3); verified `paused() == true` | ✓ |
| Transfer while paused | Shared | `transfer(scratch, 1)` static call captured expected `CMTAT_InvalidTransfer`; no transaction broadcast | ✓ expected revert |
| `unpause()` / `paused()` | Shared | Unpaused: [`0x57c7…c672`](https://sepolia.etherscan.io/tx/0x57c75aadfa5c59b5f5e19491abaf91ef700b12d9e8572573c8c0525c368ec672); verified `paused() == false` | ✓ |
| Transfer after unpause | Shared | Transferred `1` to scratch: [`0x79bd…a6ff`](https://sepolia.etherscan.io/tx/0x79bd24f8bb47d0d367b54864c664f3cb73414828febbd0e93d2dfb8c673ea6ff) | ✓ |
| Minimal DocumentEngine | New engine | Deployed [`0x758a7F7794e82f76ce5FE96167074d3E6FE018b7`](https://sepolia.etherscan.io/address/0x758a7F7794e82f76ce5FE96167074d3E6FE018b7): [`0xcdf2…ba8e`](https://sepolia.etherscan.io/tx/0xcdf2b94c8d33294261ef0d481e5b41e6c51167010d513344f0f855dca103ba8e) | ✓ |
| `setDocumentEngine` | Shared | Set the new engine: [`0x5d6a…f11d`](https://sepolia.etherscan.io/tx/0x5d6ae974b32286184740bc78b6fb7417ed85ff96d2ec118163ebb86e5285f11d) | ✓ |
| Register ERC-1643 document | DocumentEngine | Registered `cmtat-issue-27-thomas0903`: [`0x4f40…8985`](https://sepolia.etherscan.io/tx/0x4f40682d3a6d69e9e3efac3a99c3fb72a39fc2a1e6b2162dfc43fdcb1148985e) | ✓ |
| `getDocument` | Shared | URI `https://example.invalid/cmtat/issue-27/thomas0903`; hash `0xfb94832cbe34a9628180e33becbe1d80721dfa44a88eb77cf6d76bf9a6977063`; nonzero timestamp | ✓ |
| `getAllDocuments` | Shared | Returned `["cmtat-issue-27-thomas0903"]` | ✓ |
| Throwaway CMTAT | New CMTAT | Deployed [`0x4B2c17A1084e1c920a90801263D087184bfB45b1`](https://sepolia.etherscan.io/address/0x4B2c17A1084e1c920a90801263D087184bfB45b1): [`0x66fb…9369`](https://sepolia.etherscan.io/tx/0x66fb0544e86fdbbcee5aeb7540300a1b195d533bd1e553cfd8565f888a0b9369) | ✓ |
| `grantRole` / `hasRole` | Throwaway | Granted scratch MINTER: [`0x07a1…81b1`](https://sepolia.etherscan.io/tx/0x07a136bfb31e06357cba5990a3242fc53ea0da22a0375014d429e4a0fae081b1); verified `true` | ✓ |
| Scratch mint | Throwaway | Scratch signer minted `2` to itself: [`0xf2f2…51df`](https://sepolia.etherscan.io/tx/0xf2f26accb3b7433153e63e55c2464c75a8d595c64a26e17eee46740d85dc51df) | ✓ |
| `revokeRole` / `hasRole` | Throwaway | Revoked scratch MINTER: [`0x2dd3…ec1d`](https://sepolia.etherscan.io/tx/0x2dd39f4365eed2e6f6787340a62a3f5cb27dbf6601a59de705267b0e2d65ec1d); verified `false` | ✓ |
| Unauthorized mint | Throwaway | Scratch mint static call captured expected `AccessControlUnauthorizedAccount`; no transaction broadcast | ✓ expected revert |
| Regrant for renounce | Throwaway | Regranted scratch MINTER: [`0xb591…7ab`](https://sepolia.etherscan.io/tx/0xb591087591a42c998943d55990815d6f9763876215ba5683a23e61c8452547ab) | ✓ |
| `renounceRole` | Throwaway | Scratch signer called its own renounce: [`0xb664…fe7a`](https://sepolia.etherscan.io/tx/0xb664d7cffa57cad8199da66de6772af272c6da65052accb36ab507d70dd4fe7a); final `hasRole == false` | ✓ |
| Pause before deactivation | Throwaway | Paused: [`0xc888…ee70`](https://sepolia.etherscan.io/tx/0xc88820f84feaaab8472d2d2b7da657583a4d1979ac1150a57159e8fa95f7ee70) | ✓ |
| `deactivateContract()` | Throwaway only | Deactivated: [`0xebb5…8775`](https://sepolia.etherscan.io/tx/0xebb510e78a42cd64c77ff08add8fe126aee715fa8e9f312ffcf201c1dc7b8775); verified `deactivated() == true` | ✓ irreversible |
| Unpause after deactivation | Throwaway only | Static call captured expected `CMTAT_PauseModule_ContractIsDeactivated`; no transaction broadcast | ✓ expected revert |

Final independent reads:

- Shared CMTAT: `paused=false`, `deactivated=false`, forwarder zero, `isTrustedForwarder(operator)=false`, DocumentEngine set to `0x758a…18b7`, scratch balance `1`.
- Throwaway CMTAT: `paused=true`, `deactivated=true`, scratch MINTER `false`, scratch balance and total supply `2`.

## Validation

| Command | Result |
|---|---|
| `npx hardhat compile` | pass |
| Focused issue-27 tests | 4 passing |
| Local experiment runner | pass |
| Full `npx hardhat test` | 51 passing |
| `npx tsc --noEmit` | pass |
| `npm run slither` | analyzed 124 contracts; no high-severity findings (raw command exits 255 on the repository's existing low/medium findings) |
