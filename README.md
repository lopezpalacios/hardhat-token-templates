# hardhat-token-templates

Hardhat v2 + TypeScript template to compile, test, analyze (Slither) and deploy three token types:

| Contract | Standard | Use case | Source |
|---|---|---|---|
| [`MyERC20`](contracts/MyERC20.sol) | ERC-20 | Fungible utility/payment token | OpenZeppelin v5 |
| [`TokenThomas0903`](contracts/Token_thomas0903.sol) | ERC-20 capped | Thomas's capped contributor token | OpenZeppelin v5 |
| [`UsdcMerkleAirdrop`](contracts/UsdcMerkleAirdrop_thomas0903.sol) | Merkle distributor | Fixed USDC claims with compact bitmap tracking | OpenZeppelin v5 |
| [`UsdcStream_nutemmax`](contracts/UsdcStream_nutemmax.sol) | USDC stream | Linear payment stream with payer cancel and payee pull withdrawals | OpenZeppelin v5 |
| [`Token_sejmasijaric`](contracts/Token_sejmasijaric.sol) | ERC-20 | Loyalty token that rewards large transfers with 1 reward token | OpenZeppelin v5 |
| [`MyNFT`](contracts/MyNFT.sol) | ERC-721 | NFT collection | OpenZeppelin v5 |
| [`Token_marmayer`](contracts/Token_marmayer.sol) | ERC-20 | Casino token with on-chain dice game (fair odds) | OpenZeppelin v5 |
| [`CMTATStandalone`](https://github.com/CMTA/CMTAT) | CMTAT v3.0.0 | Regulated security token (equity, debt, tokenized shares) under Swiss law | [CMTA](https://cmta.ch) |
| [`Token_lopezpalacios`](contracts/Token_lopezpalacios.sol) | ERC-20 capped | Fixed-max-supply token (contributor demo) | OpenZeppelin v5 |
| [`Token_nutemmax`](contracts/Token_nutemmax.sol) | ERC-20 fee | Treasury-fee token (contributor demo) | OpenZeppelin v5 |

## Quickstart

```bash
npm install
cp .env.example .env   # fill in RPC URLs, PRIVATE_KEY, ETHERSCAN_API_KEY
npx hardhat compile
npx hardhat test
```

Requires **Node 22 LTS** (Hardhat 2 does not support Node 23+).

## Deployer key & test ETH

Use a **dedicated deployer key** — never your personal MetaMask key (it can't be read programmatically anyway, by design). Recommended storage is the macOS Keychain so the key never sits in a plaintext file:

```bash
# one-time: generate a fresh deployer straight into the Keychain (prints only the address)
node -e "const w=require('ethers').Wallet.createRandom();require('child_process').execSync('security add-generic-password -U -s eth-deployer -a deployer -w '+w.privateKey);console.log(w.address)"

# deploy: inject the key at run time instead of putting it in .env
PRIVATE_KEY=$(security find-generic-password -s eth-deployer -w) \
  npx hardhat ignition deploy ignition/modules/MyERC20.ts --network sepolia --verify
```

`.env` `PRIVATE_KEY` still works and is fine for throwaway testnet keys, but the Keychain pattern is the default here. On Linux, `pass` or `secret-tool` are the equivalents.

**Fund the deployer with Sepolia ETH** (free, needed for gas):

- [Google Cloud Web3 faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia) — no login wall, 0.05 ETH/day
- [Alchemy Sepolia faucet](https://www.alchemy.com/faucets/ethereum-sepolia) — requires free Alchemy account
- [Chainlink faucet](https://faucets.chain.link/sepolia) — GitHub login

Rules: mainnet keys never live on disk in plaintext — use a hardware wallet (`@nomicfoundation/hardhat-ledger`) or deploy from a key that transfers ownership/admin to a Safe multisig immediately after.

---

## The contracts

### 1. MyERC20 — fungible token

Plain ERC-20 with two extensions:

- **Mintable** — `mint(to, amount)`, restricted to the contract `owner` (OpenZeppelin `Ownable`).
- **Burnable** — any holder can destroy their own tokens via `burn(amount)` or `burnFrom(account, amount)` (with allowance).

The full `initialSupply` is minted to `owner_` at deployment. 18 decimals (ERC-20 default).

```
constructor(string name_, string symbol_, uint256 initialSupply, address owner_)
```

| Function | Access | Effect |
|---|---|---|
| `mint(to, amount)` | owner only | create new tokens |
| `burn(amount)` | any holder | destroy own tokens |
| `burnFrom(from, amount)` | needs allowance | destroy someone else's tokens |
| `transfer` / `approve` / `transferFrom` | standard | ERC-20 |

When to pick it: you need a straightforward fungible token and a single admin key is acceptable. For multi-role admin, swap `Ownable` for `AccessControl`.

### TokenThomas0903 — Thomas's capped contributor token

An ERC-20 variant with a permanent maximum supply. The owner can mint only
within the immutable `cap()`, while holders can burn their own tokens.

```
constructor(string name_, string symbol_, uint256 initialSupply, uint256 cap_, address owner_)
```

| Function | Access | Effect |
|---|---|---|
| `mint(to, amount)` | owner only | mint without exceeding the permanent cap |
| `burn(amount)` | any holder | destroy the holder's own tokens |
| `cap()` | view | return the immutable maximum total supply |
| `transfer` / `approve` / `transferFrom` | standard | ERC-20 operations |

Sepolia deployment: [`TokenThomas0903`](https://sepolia.etherscan.io/address/0x07c818767E30ECCe747b8ab3fFD066Fbfc418D6E#code).

To view the live supply/cap dashboard without signing or spending gas:

```bash
npx ts-node scripts/cap-meter-thomas0903.ts
```

### UsdcMerkleAirdrop — Merkle USDC distribution

An immutable-root distributor for Circle's official Sepolia USDC. The claim
list stays off-chain: the contract stores the Merkle root, fixed total
allocation, cumulative claimed amount, and a bitmap of claimed indices. Any
relayer may submit a valid proof, but USDC is always sent to the leaf's
recipient. The demo uses 6-decimal USDC amounts and allocates 1 USDC to each
of two existing contributor addresses.

```
constructor(IERC20 token_, bytes32 merkleRoot_, uint256 totalAllocation_)
```

| Function | Access | Effect |
|---|---|---|
| `claim(index, account, amount, proof)` | anyone with a valid proof | mark the index and transfer USDC to `account` |
| `isClaimed(index)` | view | check the bitmap for an index |
| `merkleRoot()` / `totalAllocation()` | view | inspect the immutable distribution bounds |
| `claimedAmount()` | view | return the cumulative claimed amount |

Build the generic sorted-pair tree and proof artifact with:

```bash
npx ts-node scripts/build-usdc-merkle-thomas0903.ts
```

The current artifact uses Circle's official Sepolia USDC at
`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`; amounts are encoded in base
units (`1 USDC = 1_000_000`).

Sepolia demo deployment: [`0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE`](https://sepolia.etherscan.io/address/0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE). Full deployment and claim evidence is in [`docs/usdc-merkle-airdrop-thomas0903.md`](docs/usdc-merkle-airdrop-thomas0903.md).

### UsdcStream_nutemmax — linear USDC payment stream

A Sablier-style stream for Circle's official Sepolia USDC. The payer approves
USDC and creates a stream with `payee`, `totalAmount`, `startTime`, and
`endTime`. The contract escrows the full amount. The payee can withdraw the
vested portion over time, and the payer can cancel the stream to split vested
funds to the payee and unvested funds back to the payer.

USDC uses 6 decimals, so `1 USDC = 1_000_000` base units.

```
constructor(address usdc_)
```

| Function | Access | Effect |
|---|---|---|
| `createStream(payee, totalAmount, startTime, endTime)` | payer | escrow approved USDC and start a linear stream |
| `withdraw(streamId)` | payee only | transfer currently vested, unwithdrawn USDC |
| `cancelStream(streamId)` | payer only | send vested remainder to payee and refund unvested amount to payer |
| `vestedAmount(streamId)` / `withdrawableAmount(streamId)` | view | inspect stream accrual |

Sepolia deployment: [`0x6FB1c216b462b079641b7443441787199Dd55C98`](https://sepolia.etherscan.io/address/0x6FB1c216b462b079641b7443441787199Dd55C98). Full deployment and live-stream evidence is in [`docs/usdc-stream-nutemmax.md`](docs/usdc-stream-nutemmax.md).

### Token_sejmasijaric — loyalty ERC-20

A mintable, burnable ERC-20 that gives the sender a 1-token reward whenever a transfer exceeds 100 tokens. The reward is minted on transfer and is intended to encourage repeat usage while keeping the contract simple.

```
constructor(string name_, string symbol_, uint256 initialSupply, address owner_)
```

| Function | Access | Effect |
|---|---|---|
| `mint(to, amount)` | owner only | create new tokens |
| `transfer` / `transferFrom` | any holder | standard ERC-20 transfer; if value > 100 tokens, the sender receives 1 reward token |
| `burn(amount)` | any holder | destroy own tokens |
| `burnFrom(from, amount)` | needs allowance | destroy someone else's tokens |

When to pick it: you want a lightweight fungible token with a loyalty mechanic for large transfers, without introducing a separate reward pool or staking contract.

### 2. MyNFT — NFT collection

ERC-721 with `ERC721Enumerable` (on-chain iteration: `totalSupply()`, `tokenByIndex()`, `tokenOfOwnerByIndex()`).

- **Sequential IDs** — first mint is token `0`, then `1`, `2`, …
- **Owner-only mint** — `safeMint(to)` returns the new token ID.
- **Configurable metadata** — `tokenURI(id)` = `baseURI + id`. Owner can repoint `setBaseURI()` (e.g. reveal flow: placeholder URI → final IPFS CID).

```
constructor(string name_, string symbol_, string baseTokenURI_, address owner_)
```

| Function | Access | Effect |
|---|---|---|
| `safeMint(to)` | owner only | mint next sequential ID |
| `setBaseURI(uri)` | owner only | repoint metadata |
| `tokenURI(id)` | view | `baseURI + id` |
| `totalSupply()` etc. | view | enumeration |

Note: `Enumerable` adds gas cost per transfer. Drop it if you don't need on-chain enumeration (off-chain indexers cover most cases).

### Token_marmayer — casino token

ERC-20 with a built-in fair dice game. Players bet tokens on a two-dice roll; winnings are paid from a house pool held by the contract. Zero house edge (EV = 1x per token bet).

```
constructor(string name_, string symbol_, uint256 initialSupply, address owner_)
```

**Dice payouts:**

| Roll | Condition | Probability | Payout |
|---|---|---|---|
| Snake eyes | Both dice = 1 | 1/36 (2.8%) | 9x |
| Other doubles | (2,2)…(6,6) | 5/36 (13.9%) | 3x |
| Sum of 7 | (1,6), (2,5)… | 6/36 (16.7%) | 2x |
| Loss | Everything else | 24/36 (66.7%) | 0x |

| Function | Access | Effect |
|---|---|---|
| `mint(to, amount)` | owner only | create new tokens |
| `fundHouse(amount)` | any holder | transfer tokens to house pool |
| `houseBalance()` | view | tokens available for payouts |
| `rollDice(betAmount)` | any holder | bet tokens on a dice roll |
| `burn(amount)` | any holder | destroy own tokens |

Randomness uses `block.prevrandao` — suitable for testnet demos only. Production would require Chainlink VRF.

#### Uniswap v3 — CASINO/USDC swap + concentrated liquidity (marmayer)

Live integration of Uniswap v3 on Sepolia: swap USDC → CASINO via SwapRouter02, then
provide concentrated liquidity through the NonfungiblePositionManager (mint → collect →
decrease/burn). `scripts/uniswap-v3-marmayer.ts` runs the whole flow;
`CasinoLpVault_marmayer` is a bonus vault that parks the house pool as an LP position (it
holds the position NFT) instead of leaving it idle.

- Fee tier **3000 (0.30%)**, tick spacing 60; token0 = USDC (6 dec), token1 = CASINO (18 dec).
- Mind the 18-vs-6 decimal gap: it is baked into `sqrtPriceX96` — scale each amount by its
  own token's decimals. See `docs/uniswap-v3-marmayer.md` for the mechanics, slippage /
  `amountOutMinimum` handling, and step-by-step live-run instructions.
- Sepolia addresses: Factory `0x0227628f3F023bb0B980b67D528571c95c6DaC1c`, SwapRouter02
  `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E`, NonfungiblePositionManager
  `0x1238536071E1c677A632429e3655c799b22cDA52`.

#### ConfidentialToken — FHE-encrypted-balance token (ERC-7984 / Zama fhEVM) (marmayer)

The privacy counterpart to the transparent tokens above: balances and transfer amounts are
**encrypted on-chain** with fully homomorphic encryption, yet still transferable and composable.
Built on Zama's fhEVM (`@fhevm/solidity` + OpenZeppelin `@openzeppelin/confidential-contracts`
ERC-7984). `confidentialBalanceOf` returns an opaque `euint64` ciphertext handle — only a holder
with an ACL grant can user-decrypt their own balance off-chain via the Zama relayer/KMS.

Because the fhEVM toolchain (Hardhat plugin, mock coprocessor, relayer SDK) can't be bolted onto
this repo's shared config without breaking scope/CI, it lives in a **self-contained sub-project**
[`fhevm-marmayer/`](fhevm-marmayer) — cloned from the official `zama-ai/fhevm-hardhat-template`,
with its own `package.json`/lockfile/`hardhat.config.ts`. Root `hardhat compile`/`test`/Slither
never descend into it, so root CI is unaffected.

- Contract: [`fhevm-marmayer/contracts/ConfidentialToken_marmayer.sol`](fhevm-marmayer/contracts/ConfidentialToken_marmayer.sol) — encrypted mint in the constructor + owner-gated `mint`.
- Mock-mode tests (no network/secrets): `cd fhevm-marmayer && npm install && npx hardhat test` — encrypted mint, confidential transfer between two signers, ciphertext-handle assertion, ACL enforcement.
- Live-Sepolia scripts: encrypted-mint check, ONE confidential transfer, and relayer-SDK user-decrypt.
- Writeup: [`docs/zama-confidential-vs-transparent.md`](docs/zama-confidential-vs-transparent.md) (FHE model, gas/latency tradeoffs, securities use-cases vs transparent CMTAT). Evidence: [`evidence/marmayer/zama-confidential-token.md`](evidence/marmayer/zama-confidential-token.md).

### CMTATStandalone — regulated security token

[CMTAT](https://github.com/CMTA/CMTAT) (Capital Markets and Technology Association Token) is the reference open-source standard for tokenized securities under Swiss law (DLT Act). It is an ERC-20 wrapped in compliance machinery. This template deploys **v3.0.0 standalone** (immutable, no proxy).

**What it adds over a plain ERC-20:**

- **Pause & deactivate** — `PAUSER_ROLE` can halt all transfers (e.g. corporate action, incident).
- **Enforcement (freeze/seize)** — `ENFORCER_ROLE` can freeze individual addresses and force-transfer or force-burn balances (court order, lost-key recovery). This is what makes it a *security* token — the issuer keeps legal control.
- **Transfer validation** — optional external **RuleEngine** contract vets every transfer (whitelists/KYC, sanctions, lock-ups). Zero address = no restrictions.
- **Snapshots** — optional **SnapshotEngine** records balances at points in time (dividends, voting).
- **Documents (ERC-1643)** — optional **DocumentEngine** plus on-chain `Terms` reference (name, URI, document hash) linking the token to its legal prospectus.
- **Token metadata** — `tokenId` (e.g. ISIN), free-text `information`.
- **Gasless support** — ERC-2771 meta-transactions via an immutable trusted forwarder (zero address = disabled).
- **0 decimals** — CMTAT spec requires 0 decimals for Swiss-law share compliance (1 token = 1 share, no fractions).

**Constructor** (all wired in [`ignition/modules/CMTATStandalone.ts`](ignition/modules/CMTATStandalone.ts)):

```solidity
constructor(
    address forwarderIrrevocable,                    // ERC-2771 forwarder, 0x0 = disabled
    address admin,                                   // gets DEFAULT_ADMIN_ROLE
    ICMTATConstructor.ERC20Attributes,               // { name, symbol, decimalsIrrevocable }
    ICMTATConstructor.ExtraInformationAttributes,    // { tokenId, terms{name,uri,documentHash}, information }
    ICMTATConstructor.Engine                         // { ruleEngine, snapshotEngine, documentEngine } — 0x0 = disabled
)
```

**Roles** (OpenZeppelin `AccessControl`; `admin` can grant/revoke all):

| Role | Power |
|---|---|
| `DEFAULT_ADMIN_ROLE` | manage roles, set engines, deactivate contract |
| `MINTER_ROLE` | `mint(to, value)`, batch mint |
| `BURNER_ROLE` / `BURNER_FROM_ROLE` | forced burn / burn with allowance |
| `PAUSER_ROLE` | pause / unpause all transfers |
| `ENFORCER_ROLE` | freeze addresses, forced transfer |
| `SNAPSHOOTER_ROLE` | schedule balance snapshots (needs SnapshotEngine) |
| `DOCUMENT_ROLE` | manage ERC-1643 documents |
| `EXTRA_INFORMATION_ROLE` | update terms / tokenId / information |

Template defaults: all engines disabled, no forwarder, deployer = admin. Production checklist: deploy a RuleEngine (CMTA publishes [RuleEngine](https://github.com/CMTA/RuleEngine)) for KYC/whitelist, split roles across keys (ideally multisigs), set real `tokenId` (ISIN) and terms document hash.

Variants in the same package (not wired here): `CMTATUpgradeable` / `CMTATUpgradeableUUPS` (proxy deployments), plus specialized flavors under `deployment/` (allowlist, debt, ERC-1363, ERC-7551, light).

> Note: `contracts/CMTATImports.sol` exists only to force Hardhat to compile the CMTAT artifacts from `node_modules` — it contains no logic.

### 4. Token_nutemmax — treasury-fee ERC-20

ERC-20 with burn support, owner minting, and a capped transfer fee routed to a treasury.

- **Fee on transfers** — ordinary wallet-to-wallet transfers send `feeBps` to `treasury`.
- **Capped fee control** — owner can tune the fee, but never above `MAX_FEE_BPS` (5%).
- **Treasury control** — owner can rotate treasury, but never to the zero address.

```
constructor(
    string name_,
    string symbol_,
    uint256 initialSupply,
    address owner_,
    address treasury_,
    uint16 feeBps_
)
```

| Function | Access | Effect |
|---|---|---|
| `mint(to, amount)` | owner only | create new tokens |
| `setFeeBps(feeBps)` | owner only | update transfer fee, max 500 bps |
| `setTreasury(treasury)` | owner only | update fee recipient |
| `burn(amount)` | any holder | destroy own tokens |
| `transfer` / `transferFrom` | standard | transfer net amount and route fee to treasury |

When to pick it: you need a demo token with protocol revenue or operations funding. For production, use a multisig owner and be explicit with users that fees can change.

---

## Contributors & wallets

Each contributor operates from their own **dedicated Sepolia deployer wallet** (Keychain-backed, not their personal MetaMask). Verified on-chain as active EOAs. Use only your own wallet for your issues.

| Contributor | Deployer wallet | Explorer |
|---|---|---|
| @lopezpalacios | `0x664644392ecd16D81c8af69D548c7870D4436930` | [↗](https://sepolia.etherscan.io/address/0x664644392ecd16D81c8af69D548c7870D4436930) |
| @thomas0903 | `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36` | [↗](https://sepolia.etherscan.io/address/0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36) |
| @sejmasijaric | `0x092E95E1c987fF29129Aa2De9AC086447147Ecd3` | [↗](https://sepolia.etherscan.io/address/0x092E95E1c987fF29129Aa2De9AC086447147Ecd3) |
| @marmayer | `0xcBED6E8a9971baF761992cCC25f664875C1Ead52` | [↗](https://sepolia.etherscan.io/address/0xcBED6E8a9971baF761992cCC25f664875C1Ead52) |
| @nutemmax | `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094` | [↗](https://sepolia.etherscan.io/address/0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094) |

### Sepolia protocol & token addresses (verified on-chain)

| What | Address | Notes |
|---|---|---|
| Circle USDC | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` | 6 decimals; faucet at [faucet.circle.com](https://faucet.circle.com) |
| Aave v3 Pool | `0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951` | — |
| **Aave USDC** | `0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8` | Aave lists its *own* USDC, **not** Circle's; mint via Aave faucet `0xC959483DBa39aa9E78757139af0e9a2EDEb3f42D` |
| aEthUSDC | `0x16dA4541aD1807f4443d92D26044C1147406EB80` | receipt token for supplied USDC |
| variableDebtUSDC | `0x36B5dE936eF1710E1d22EabE5231b28581a92ECc` | — |
| Uniswap v3 SwapRouter02 | `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E` | WETH9 `0xfFf9…6B14`, factory `0x0227…aC1c` |

### USDC use cases (issues #18–#22)

Each contributor builds a DeFi use case on test USDC. Landed so far:

- **@lopezpalacios — Aave v3 lending** (#21): `AaveVault_lopezpalacios` borrows USDC against LINK collateral (Aave's Sepolia USDC reserve is supply-cap-blocked). Live run + findings in [`docs/aave-lending-lopezpalacios.md`](docs/aave-lending-lopezpalacios.md).
- **@nutemmax — linear USDC stream**: `UsdcStream_nutemmax` escrows Circle Sepolia USDC and releases it linearly over time. A 10-minute Sepolia stream was created and withdrawn mid-stream; details are in [`docs/usdc-stream-nutemmax.md`](docs/usdc-stream-nutemmax.md).

---

## Deploy (Hardhat Ignition)

Local node:

```bash
npx hardhat node   # in another terminal
npx hardhat ignition deploy ignition/modules/MyERC20.ts --network localhost
npx hardhat ignition deploy ignition/modules/MyNFT.ts --network localhost
npx hardhat ignition deploy ignition/modules/CMTATStandalone.ts --network localhost
```

Sepolia (with Etherscan verification):

```bash
npx hardhat ignition deploy ignition/modules/MyERC20.ts --network sepolia --verify
```

Override default constructor args with a parameters file (see [`ignition/params.example.json`](ignition/params.example.json)):

```bash
npx hardhat ignition deploy ignition/modules/CMTATStandalone.ts \
  --network sepolia --parameters ignition/params.example.json
```

## Static analysis (Slither)

CI runs [Slither](https://github.com/crytic/slither) on every push/PR ([`.github/workflows/ci.yml`](.github/workflows/ci.yml), fails on high-severity findings). Locally:

```bash
pipx install slither-analyzer   # or: pip3 install slither-analyzer
npm run slither
```

Config in `slither.config.json` (dependencies and tests excluded).

## Agentic skills (LLM support)

The repo ships context files that let coding agents (Claude Code, Cursor, Copilot, …) understand and operate it without re-deriving conventions:

- **[`CLAUDE.md`](CLAUDE.md)** — repo map for agents: commands, hard constraints (Node 22, CMTAT from GitHub not npm, decimals=0, the `CMTATImports.sol` compile-shim trick), and the rule that every contract ships with module + tests + docs. Claude Code loads it automatically; other tools can be pointed at it (or symlink `AGENTS.md`).
- **[`.claude/skills/`](.claude/skills/)** — task-level playbooks, auto-discovered by Claude Code:

| Skill | What it does |
|---|---|
| [`deploy-token`](.claude/skills/deploy-token/SKILL.md) | Guided Ignition deployment: pick contract + network, build a parameters file, deploy, verify. Includes CMTAT mainnet guardrails (multisig admin, ISIN/terms confirmation, role-splitting reminder) and known failure modes. |
| [`add-token-contract`](.claude/skills/add-token-contract/SKILL.md) | Extend the template correctly: new contract = Solidity (or `CMTATImports.sol` entry for CMTAT variants) + Ignition module + tests + README section, then compile/test gate. |
| [`audit-contracts`](.claude/skills/audit-contracts/SKILL.md) | Security pass: Slither run + manual checklist for token-specific risks (uncapped mint, metadata rug, CMTAT role hygiene, RuleEngine wiring, terms-hash integrity) → go/no-go report. |

With Claude Code, natural prompts route to them: *"deploy the CMTAT to sepolia"*, *"add an ERC-1155 to this template"*, *"is this safe to ship?"*.

## Project layout

```
contracts/            MyERC20.sol, MyNFT.sol, CMTATImports.sol
.claude/skills/       agent skills (deploy-token, add-token-contract, audit-contracts)
CLAUDE.md             agent context: commands, constraints, conventions
ignition/modules/     one Ignition deploy module per contract
ignition/params.example.json
test/tokens.test.ts   unit tests for all three contracts
slither.config.json   Slither settings
.github/workflows/    CI: compile + test + slither
```

## Scripts

```bash
npm test           # hardhat test
npm run compile    # hardhat compile
npm run slither    # slither . (needs local install)
```

## License

Template code MIT. CMTAT is MPL-2.0, OpenZeppelin MIT.

## Live deployments (Sepolia)

| Contract | Address |
|---|---|
| MyERC20 | [`0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58`](https://sepolia.etherscan.io/address/0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58) |
| MyNFT | [`0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E`](https://sepolia.etherscan.io/address/0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E) |
| CMTATStandalone | [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) |
| Token_nutemmax | [`0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632`](https://sepolia.etherscan.io/address/0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632) |

Shared deployer/admin: `0x664644392ecd16D81c8af69D548c7870D4436930`. `Token_nutemmax` was deployed by `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094` with Ignition deployment id `nutemmax-sepolia`.
