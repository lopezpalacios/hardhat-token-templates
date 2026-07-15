// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @dev Test-only stand-in for the Aave v3 Pool. Tracks supplied/borrowed balances
///      and holds real ERC-20s so the vault's approve/transfer paths are exercised.
///      Not production Aave — no interest, no LTV enforcement beyond a simple check.
contract MockAavePool {
    using SafeERC20 for IERC20;

    mapping(address => mapping(address => uint256)) public supplied; // user => asset => amount
    mapping(address => mapping(address => uint256)) public debt; // user => asset => amount

    function supply(address asset, uint256 amount, address onBehalfOf, uint16) external {
        IERC20(asset).safeTransferFrom(msg.sender, address(this), amount);
        supplied[onBehalfOf][asset] += amount;
    }

    function withdraw(address asset, uint256 amount, address to) external returns (uint256) {
        uint256 bal = supplied[msg.sender][asset];
        if (amount > bal) amount = bal;
        supplied[msg.sender][asset] = bal - amount;
        IERC20(asset).safeTransfer(to, amount);
        return amount;
    }

    function borrow(address asset, uint256 amount, uint256, uint16, address onBehalfOf) external {
        debt[onBehalfOf][asset] += amount;
        IERC20(asset).safeTransfer(msg.sender, amount);
    }

    function repay(address asset, uint256 amount, uint256, address onBehalfOf) external returns (uint256) {
        uint256 d = debt[onBehalfOf][asset];
        if (amount > d) amount = d;
        IERC20(asset).safeTransferFrom(msg.sender, address(this), amount);
        debt[onBehalfOf][asset] = d - amount;
        return amount;
    }

    function getUserAccountData(address user)
        external
        view
        returns (uint256, uint256, uint256, uint256, uint256, uint256)
    {
        // Report a fixed healthy snapshot for the test asset pair.
        uint256 collateral = supplied[user][_anyAsset];
        return (collateral, 0, collateral / 2, 8000, 7500, type(uint256).max);
    }

    // set by test to point getUserAccountData at the collateral asset
    address private _anyAsset;

    function setAccountAsset(address asset) external {
        _anyAsset = asset;
    }
}
