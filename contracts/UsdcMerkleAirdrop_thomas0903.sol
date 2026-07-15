// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {MerkleProof} from "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";
import {BitMaps} from "@openzeppelin/contracts/utils/structs/BitMaps.sol";

/// @title Merkle USDC airdrop for @thomas0903
/// @notice Distributes a fixed USDC allocation using one on-chain Merkle root.
/// @dev Leaves are double-hashed abi.encode(index, account, amount). Internal
///      nodes are commutative keccak256 pairs, matching the builder script.
contract UsdcMerkleAirdrop {
    using SafeERC20 for IERC20;
    using BitMaps for BitMaps.BitMap;

    error InvalidToken();
    error InvalidRoot();
    error InvalidTotalAllocation();
    error InvalidAccount();
    error InvalidAmount();
    error InvalidProof();
    error AlreadyClaimed(uint256 index);
    error OverAllocation(uint256 claimedAmount, uint256 amount, uint256 totalAllocation);

    IERC20 public immutable token;
    bytes32 public immutable merkleRoot;
    uint256 public immutable totalAllocation;
    uint256 public claimedAmount;

    BitMaps.BitMap private _claimed;

    event Claimed(uint256 indexed index, address indexed account, uint256 amount);

    constructor(IERC20 token_, bytes32 merkleRoot_, uint256 totalAllocation_) {
        if (address(token_) == address(0)) revert InvalidToken();
        if (merkleRoot_ == bytes32(0)) revert InvalidRoot();
        if (totalAllocation_ == 0) revert InvalidTotalAllocation();

        token = token_;
        merkleRoot = merkleRoot_;
        totalAllocation = totalAllocation_;
    }

    /// @notice Claim an allocation. Anyone may submit a valid claim for the recipient.
    function claim(
        uint256 index,
        address account,
        uint256 amount,
        bytes32[] calldata proof
    ) external {
        if (_claimed.get(index)) revert AlreadyClaimed(index);
        if (account == address(0)) revert InvalidAccount();
        if (amount == 0) revert InvalidAmount();

        bytes32 leaf = keccak256(bytes.concat(keccak256(abi.encode(index, account, amount))));
        if (!MerkleProof.verifyCalldata(proof, merkleRoot, leaf)) revert InvalidProof();

        uint256 nextClaimedAmount = claimedAmount + amount;
        if (nextClaimedAmount > totalAllocation) {
            revert OverAllocation(claimedAmount, amount, totalAllocation);
        }

        _claimed.set(index);
        claimedAmount = nextClaimedAmount;
        token.safeTransfer(account, amount);

        emit Claimed(index, account, amount);
    }

    /// @notice Return whether the claim-list index has already been consumed.
    function isClaimed(uint256 index) external view returns (bool) {
        return _claimed.get(index);
    }
}
