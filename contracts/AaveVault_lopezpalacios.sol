// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @dev Minimal slice of the Aave v3 Pool interface used by this vault.
interface IAaveable {
    function supply(address asset, uint256 amount, address onBehalfOf, uint16 referralCode) external;
    function withdraw(address asset, uint256 amount, address to) external returns (uint256);
    function borrow(address asset, uint256 amount, uint256 interestRateMode, uint16 referralCode, address onBehalfOf) external;
    function repay(address asset, uint256 amount, uint256 interestRateMode, address onBehalfOf) external returns (uint256);
    function getUserAccountData(address user)
        external
        view
        returns (
            uint256 totalCollateralBase,
            uint256 totalDebtBase,
            uint256 availableBorrowsBase,
            uint256 currentLiquidationThreshold,
            uint256 ltv,
            uint256 healthFactor
        );
}

/// @title AaveVault_lopezpalacios — an owner-controlled Aave v3 lending position.
/// @notice The owner funds the vault with USDC; the vault supplies it as collateral,
///         can borrow other reserves against it, repay, and withdraw. All borrowed
///         funds and withdrawals go to the owner. This is issue #21's deliverable:
///         a real integration with an existing money-market protocol (not a reimplementation).
contract AaveVault_lopezpalacios is Ownable {
    using SafeERC20 for IERC20;

    uint256 private constant VARIABLE_RATE = 2; // Aave variable interest rate mode

    IAaveable public immutable pool;
    IERC20 public immutable usdc;

    event Deposited(uint256 amount);
    event Borrowed(address indexed asset, uint256 amount);
    event Repaid(address indexed asset, uint256 amount);
    event Withdrawn(uint256 amount, address indexed to);

    constructor(address pool_, address usdc_, address owner_) Ownable(owner_) {
        pool = IAaveable(pool_);
        usdc = IERC20(usdc_);
    }

    /// @notice Pull `amount` USDC from the owner and supply it to Aave as collateral.
    function deposit(uint256 amount) external onlyOwner {
        usdc.safeTransferFrom(msg.sender, address(this), amount);
        usdc.forceApprove(address(pool), amount);
        pool.supply(address(usdc), amount, address(this), 0);
        emit Deposited(amount);
    }

    /// @notice Borrow `amount` of `asset` against the vault's collateral; sent to owner.
    function borrow(address asset, uint256 amount) external onlyOwner {
        pool.borrow(asset, amount, VARIABLE_RATE, 0, address(this));
        IERC20(asset).safeTransfer(msg.sender, amount);
        emit Borrowed(asset, amount);
    }

    /// @notice Repay `amount` of `asset` debt; pulls the asset from the owner.
    function repay(address asset, uint256 amount) external onlyOwner {
        IERC20(asset).safeTransferFrom(msg.sender, address(this), amount);
        IERC20(asset).forceApprove(address(pool), amount);
        pool.repay(asset, amount, VARIABLE_RATE, address(this));
        emit Repaid(asset, amount);
    }

    /// @notice Withdraw supplied USDC to the owner. Pass type(uint256).max for all.
    function withdraw(uint256 amount) external onlyOwner {
        uint256 got = pool.withdraw(address(usdc), amount, msg.sender);
        emit Withdrawn(got, msg.sender);
    }

    /// @notice Aave account snapshot for this vault; healthFactor is 1e18-scaled.
    function accountData()
        external
        view
        returns (uint256 totalCollateralBase, uint256 totalDebtBase, uint256 availableBorrowsBase, uint256 healthFactor)
    {
        (totalCollateralBase, totalDebtBase, availableBorrowsBase, , , healthFactor) = pool.getUserAccountData(address(this));
    }
}
