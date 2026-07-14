// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title Token_nutemmax — ERC-20 with a capped treasury transfer fee.
/// @notice The owner can tune the fee up to 5%; ordinary transfers pay it to treasury.
contract Token_nutemmax is ERC20, ERC20Burnable, Ownable {
    uint16 public constant MAX_FEE_BPS = 500;

    address public treasury;
    uint16 public feeBps;

    error FeeTooHigh(uint16 feeBps);
    error ZeroTreasury();

    event FeeUpdated(uint16 feeBps);
    event TreasuryUpdated(address indexed treasury);

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply,
        address owner_,
        address treasury_,
        uint16 feeBps_
    ) ERC20(name_, symbol_) Ownable(owner_) {
        _setTreasury(treasury_);
        _setFeeBps(feeBps_);
        _mint(owner_, initialSupply);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function setFeeBps(uint16 feeBps_) external onlyOwner {
        _setFeeBps(feeBps_);
    }

    function setTreasury(address treasury_) external onlyOwner {
        _setTreasury(treasury_);
    }

    function _update(
        address from,
        address to,
        uint256 value
    ) internal override {
        uint16 currentFee = feeBps;
        if (from != address(0) && to != address(0) && currentFee > 0) {
            uint256 fee = (value * currentFee) / 10_000;
            if (fee > 0) {
                super._update(from, treasury, fee);
                value -= fee;
            }
        }

        super._update(from, to, value);
    }

    function _setFeeBps(uint16 feeBps_) private {
        if (feeBps_ > MAX_FEE_BPS) {
            revert FeeTooHigh(feeBps_);
        }
        feeBps = feeBps_;
        emit FeeUpdated(feeBps_);
    }

    function _setTreasury(address treasury_) private {
        if (treasury_ == address(0)) {
            revert ZeroTreasury();
        }
        treasury = treasury_;
        emit TreasuryUpdated(treasury_);
    }
}
