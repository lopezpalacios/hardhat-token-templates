// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title ERC-20 loyalty token: large transfers earn a reward token
contract Token_sejmasijaric is ERC20, ERC20Burnable, Ownable {
    uint256 private constant REWARD_THRESHOLD = 100 * 10 ** 18;
    uint256 private constant REWARD_AMOUNT = 1 * 10 ** 18;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply,
        address owner_
    ) ERC20(name_, symbol_) Ownable(owner_) {
        _mint(owner_, initialSupply);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function _update(address from, address to, uint256 value) internal override {
        super._update(from, to, value);

        if (from != address(0) && to != address(0) && value > REWARD_THRESHOLD) {
            _mint(from, REWARD_AMOUNT);
        }
    }
}
