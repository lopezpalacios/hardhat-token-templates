// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, euint64} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import {ERC7984} from "@openzeppelin/confidential-contracts/token/ERC7984/ERC7984.sol";

/// @title ConfidentialToken_marmayer — a confidential (FHE-encrypted-balance) ERC-7984 token.
/// @author marmayer
/// @notice Balances and transfer amounts are stored on-chain as FHE ciphertext handles
///         (`euint64`), never as plaintext. Only an address with an ACL grant over a given
///         handle (the balance holder, via ERC7984's `_update`) can user-decrypt it off-chain
///         through the Zama relayer/KMS. The token remains transferable and composable because
///         the coprocessor performs homomorphic add/sub on the ciphertexts.
///
/// @dev Inheritance notes:
///  - `ERC7984` (OpenZeppelin confidential-contracts 0.5.1) is the ERC-7984 implementation.
///    Its constructor is 3-arg `(name, symbol, contractURI)` — it does NOT take an owner, so
///    ownership is layered on separately via `Ownable2Step`.
///  - `ZamaEthereumConfig` wires the FHE coprocessor/ACL/KMS system-contract addresses. Under
///    the Hardhat mock coprocessor the plugin overrides these; on Sepolia it uses the live ones.
///  - `_mint(to, euint64)` takes an already-encrypted handle (not a raw uint) and internally
///    grants the recipient the ACL allowance needed to decrypt their new balance.
contract ConfidentialToken_marmayer is ERC7984, ZamaEthereumConfig, Ownable2Step {
    /// @param initialOwner   receives the initial encrypted mint and becomes contract owner.
    /// @param initialAmount  clear amount to trivially-encrypt and mint at deploy time (0 to skip).
    constructor(
        address initialOwner,
        uint64 initialAmount
    ) ERC7984("Confidential Token", "cTOKEN", "") Ownable(initialOwner) {
        if (initialAmount > 0) {
            // FHE.asEuint64 produces a "trivial" ciphertext handle for the clear amount.
            // _mint credits it to `initialOwner` and grants them the ACL to decrypt it.
            _mint(initialOwner, FHE.asEuint64(initialAmount));
        }
    }

    /// @notice Owner-gated confidential mint of a clear amount (trivially encrypted on-chain).
    /// @dev The amount is public at call time (it is a plaintext argument), but the resulting
    ///      on-chain balance is ciphertext. Use a confidential transfer for a fully-hidden amount.
    /// @return transferred the encrypted amount actually minted.
    function mint(address to, uint64 amount) external onlyOwner returns (euint64 transferred) {
        return _mint(to, FHE.asEuint64(amount));
    }
}
