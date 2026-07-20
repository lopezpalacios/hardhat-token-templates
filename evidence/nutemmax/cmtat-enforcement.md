# CMTAT enforcement — nutemmax

Shared Sepolia CMTAT: [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201)

Script: `scripts/cmtat-enforcement-nutemmax.ts`

Operator: `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094`

## Evidence

| Function | What I did | Tx hash | Result |
|---|---|---|---|
| `hasRole` | Verified `MINTER_ROLE`, `ENFORCER_ROLE`, `ERC20ENFORCER_ROLE`, and `SNAPSHOOTER_ROLE` for operator | read | ✓ |
| `mint(address,uint256)` | Minted `100` to operator | [`0x84a645adff403ba7728c1678ed9b468258c7338e3a14e8c78d007a1724b371c5`](https://sepolia.etherscan.io/tx/0x84a645adff403ba7728c1678ed9b468258c7338e3a14e8c78d007a1724b371c5) | ✓ |
| `mint(address,uint256)` | Minted `2` to second test address `0xbBfF31b13AA347aFF68F39B72c35CE4C3f683e27` before freezing it | [`0xd6a13d9a65cc2bc8e2b12bc50b515f01845a894ca2e315e2dc3feef20a26ccdc`](https://sepolia.etherscan.io/tx/0xd6a13d9a65cc2bc8e2b12bc50b515f01845a894ca2e315e2dc3feef20a26ccdc) | ✓ |
| `setAddressFrozen(addr,true)` / `isFrozen(addr)` | Froze `0xbBfF31b13AA347aFF68F39B72c35CE4C3f683e27` and verified `isFrozen == true` | [`0xb740c2a128d4932b95ec278f3a86ce22eed1d01cc7c65186c953c5a8e1695dce`](https://sepolia.etherscan.io/tx/0xb740c2a128d4932b95ec278f3a86ce22eed1d01cc7c65186c953c5a8e1695dce) | ✓ |
| `transfer(to frozen)` | Captured expected revert with `staticCall` | staticCall | ✓ |
| `transfer(from frozen)` | Captured expected revert with `staticCall` | staticCall | ✓ |
| `setAddressFrozen(addr,false)` / `isFrozen(addr)` | Unfroze `0xbBfF31b13AA347aFF68F39B72c35CE4C3f683e27` and verified `isFrozen == false` | [`0x3d5765f55ab2daf5ee43600ff51af514d16cee5a47652092e93c1eca0fa6e1d1`](https://sepolia.etherscan.io/tx/0x3d5765f55ab2daf5ee43600ff51af514d16cee5a47652092e93c1eca0fa6e1d1) | ✓ |
| `batchSetAddressFrozen([...],[...])` | Froze `0x2237831ba65099b0274B37bFA1A32E88c524a92E` and `0xA4005359fa2ad440A3007D357B575FC96d1485B2`; verified both frozen | [`0x737e734f552108de8a656449168a6572d73a02075355528299ef7926da00ae0c`](https://sepolia.etherscan.io/tx/0x737e734f552108de8a656449168a6572d73a02075355528299ef7926da00ae0c) | ✓ |
| `batchSetAddressFrozen([...],[...])` | Unfroze the two batch test addresses and verified both unfrozen | [`0xac8a3528bee730ddacea0e7aa764f5cf6402daad95fd298d70b6cf925efc9068`](https://sepolia.etherscan.io/tx/0xac8a3528bee730ddacea0e7aa764f5cf6402daad95fd298d70b6cf925efc9068) | ✓ |
| `freezePartialTokens(addr,amount)` | Locked `60`; verified `getFrozenTokens == 60` and `getActiveBalanceOf == 230` | [`0x4d63ef4a9cba48d07fa3442bc93d760660e7c3a2ba4734a2a0f4b8fa055777c3`](https://sepolia.etherscan.io/tx/0x4d63ef4a9cba48d07fa3442bc93d760660e7c3a2ba4734a2a0f4b8fa055777c3) | ✓ |
| `transfer(amount > active)` | Captured expected revert when transfer exceeded active balance | staticCall | ✓ |
| `unfreezePartialTokens(addr,amount)` | Released the `60` token partial lock | [`0x166208adc12ddf112a32df89e7f464507bfdf80ede63e6dabdff164c35e1d5ab`](https://sepolia.etherscan.io/tx/0x166208adc12ddf112a32df89e7f464507bfdf80ede63e6dabdff164c35e1d5ab) | ✓ |
| `SnapshotEngineMock` | Deployed snapshot engine `0x2De2426203628d66721030b45CB75C4104710bC7` for the shared CMTAT | [`0x106827dec93c277e9d1c9086d0fd7d33f86809ec7ea45b7cd32e4ca5c0186aab`](https://sepolia.etherscan.io/tx/0x106827dec93c277e9d1c9086d0fd7d33f86809ec7ea45b7cd32e4ca5c0186aab) | ✓ |
| `setSnapshotEngine` / `snapshotEngine` | Wired snapshot engine and read it back | [`0x3a3fd14014954ca39d5d12f09dbe04cbcde3e896297fc639f14c4c6eac15d214`](https://sepolia.etherscan.io/tx/0x3a3fd14014954ca39d5d12f09dbe04cbcde3e896297fc639f14c4c6eac15d214) | ✓ |
| `scheduleSnapshot` | Scheduled snapshot at `1784580900` | [`0xd377eb2403019d2fef0f77d4a4deef71717232761dd1cb5635edef5979cfe762`](https://sepolia.etherscan.io/tx/0xd377eb2403019d2fef0f77d4a4deef71717232761dd1cb5635edef5979cfe762) | ✓ |
| `snapshotInfo` | Triggered snapshot with transfer; read `ownerBalance=290`, `totalSupply=911` | [`0xf21e80dbd3801ddf0482434b80ba5f1ec30a63fb4f8aea5db2979ef524c89169`](https://sepolia.etherscan.io/tx/0xf21e80dbd3801ddf0482434b80ba5f1ec30a63fb4f8aea5db2979ef524c89169) | ✓ |
| `forcedTransfer(from,to,amount)` | Requires `DEFAULT_ADMIN_ROLE`; requested admin execution from Jesus | pending admin tx | pending |

## Admin coordination

`forcedTransfer` request to post in the issue after running the script:

```text
Please execute forcedTransfer(from, to, amount) with:
from = 0xbBfF31b13AA347aFF68F39B72c35CE4C3f683e27
to = 0xbeb618f8F4cCf7A94da662995fE899c9c3534881
amount = 1
```

After Jesus executes it, replace the pending row with the admin tx hash and final result.
