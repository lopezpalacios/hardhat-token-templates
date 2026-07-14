// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title CasinoToken — ERC-20 with a fair on-chain dice game
contract Token_marmayer is ERC20, ERC20Burnable, Ownable {
    uint256 private _nonce;

    event DiceRolled(
        address indexed player,
        uint256 bet,
        uint8 die1,
        uint8 die2,
        uint256 payout
    );

    error BetTooLarge(uint256 bet, uint256 balance);
    error BetZero();
    error HouseUnderfunded(uint256 payout, uint256 houseBalance);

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

    /// @notice Fund the house pool by transferring tokens to this contract.
    function fundHouse(uint256 amount) external {
        transfer(address(this), amount);
    }

    function houseBalance() external view returns (uint256) {
        return balanceOf(address(this));
    }

    /// @notice Bet tokens on a dice roll. Fair odds (EV = 1x).
    ///   Snake eyes (1,1) → 9x  |  Other doubles → 3x  |  Sum of 7 → 2x  |  Else → 0x
    function rollDice(uint256 betAmount) external {
        if (betAmount == 0) revert BetZero();
        if (betAmount > balanceOf(msg.sender)) {
            revert BetTooLarge(betAmount, balanceOf(msg.sender));
        }

        _transfer(msg.sender, address(this), betAmount);

        (uint8 die1, uint8 die2) = _roll();
        uint256 multiplier;

        if (die1 == 1 && die2 == 1) {
            multiplier = 9;
        } else if (die1 == die2) {
            multiplier = 3;
        } else if (uint256(die1) + uint256(die2) == 7) {
            multiplier = 2;
        }

        uint256 payout = betAmount * multiplier;
        if (payout > 0) {
            uint256 house = balanceOf(address(this));
            if (payout > house) revert HouseUnderfunded(payout, house);
            _transfer(address(this), msg.sender, payout);
        }

        emit DiceRolled(msg.sender, betAmount, die1, die2, payout);
    }

    function _roll() private returns (uint8 die1, uint8 die2) {
        unchecked { _nonce++; }
        uint256 rand = uint256(
            keccak256(abi.encodePacked(block.prevrandao, msg.sender, _nonce))
        );
        die1 = uint8((rand % 6) + 1);
        die2 = uint8(((rand >> 128) % 6) + 1);
    }
}
