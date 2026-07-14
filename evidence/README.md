# Evidence

One folder per contributor. Each of you documents your demo-workflow proof here (referenced from your issue #5–#8):

```
evidence/<github-handle>/
  YYYY-MM-DD-<what>.md   # tx hashes + Etherscan links, verify-script output, deployed addresses
```

Minimum per contributor:

- Mint txs for ERC-20 / NFT / CMTAT on the shared Sepolia contracts + assertion output (`npx ts-node scripts/verify-mints.ts <your-address>`)
- One negative test (expected revert) with the error captured
- Your own contract's Sepolia address + Etherscan link
- Link to your `docs/audit-<handle>.md`

| Contributor | Issue | Status |
|---|---|---|
| [lopezpalacios](lopezpalacios/) | [#5](https://github.com/lopezpalacios/hardhat-token-templates/issues/5) | mints done ✓ |
| [thomas0903](thomas0903/) | [#6](https://github.com/lopezpalacios/hardhat-token-templates/issues/6) | [PR #9](https://github.com/lopezpalacios/hardhat-token-templates/pull/9); workflow complete ✓ |
| [sejmasijaric](sejmasijaric/) | [#7](https://github.com/lopezpalacios/hardhat-token-templates/issues/7) | — |
| [marmayer](marmayer/) | [#8](https://github.com/lopezpalacios/hardhat-token-templates/issues/8) | — |
| [nutemmax](nutemmax/) | [#10](https://github.com/lopezpalacios/hardhat-token-templates/issues/10) | — |
