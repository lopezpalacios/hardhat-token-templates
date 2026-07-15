// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title Two-party USDC escrow with buyer/arbiter release and timeout refund
/// @notice Amounts use USDC base units: 1 USDC = 1_000_000.
contract UsdcEscrow_sejmasijaric is ReentrancyGuard {
    using SafeERC20 for IERC20;

    enum Status {
        Active,
        Released,
        Refunded
    }

    struct Escrow {
        address buyer;
        address seller;
        address arbiter;
        uint256 amount;
        uint256 deadline;
        Status status;
    }

    IERC20 public immutable usdc;
    uint256 public nextEscrowId;
    mapping(uint256 escrowId => Escrow escrow) public escrows;

    error ZeroAddress();
    error ZeroAmount();
    error InvalidDeadline(uint256 deadline, uint256 currentTimestamp);
    error EscrowNotActive(uint256 escrowId);
    error UnauthorizedRelease(address caller);
    error UnauthorizedRefund(address caller);
    error RefundTooEarly(uint256 deadline, uint256 currentTimestamp);

    event Deposited(
        uint256 indexed escrowId,
        address indexed buyer,
        address indexed seller,
        address arbiter,
        uint256 amount,
        uint256 deadline
    );
    event Released(uint256 indexed escrowId, address indexed caller, address indexed seller, uint256 amount);
    event Refunded(uint256 indexed escrowId, address indexed buyer, uint256 amount);

    constructor(address usdc_) {
        if (usdc_ == address(0)) revert ZeroAddress();
        usdc = IERC20(usdc_);
    }

    /// @notice Lock approved USDC for `seller` and appoint `arbiter` as an alternate releaser.
    /// @return escrowId The id assigned to the newly-created escrow.
    function deposit(address seller, address arbiter, uint256 amount, uint256 deadline)
        external
        nonReentrant
        returns (uint256 escrowId)
    {
        if (seller == address(0) || arbiter == address(0)) revert ZeroAddress();
        if (amount == 0) revert ZeroAmount();
        if (deadline <= block.timestamp) revert InvalidDeadline(deadline, block.timestamp);

        escrowId = nextEscrowId++;
        escrows[escrowId] = Escrow({
            buyer: msg.sender,
            seller: seller,
            arbiter: arbiter,
            amount: amount,
            deadline: deadline,
            status: Status.Active
        });

        usdc.safeTransferFrom(msg.sender, address(this), amount);
        emit Deposited(escrowId, msg.sender, seller, arbiter, amount, deadline);
    }

    /// @notice Release an active escrow to its seller. Only the buyer or arbiter may call.
    function release(uint256 escrowId) external nonReentrant {
        Escrow storage escrow = escrows[escrowId];
        if (escrow.buyer == address(0) || escrow.status != Status.Active) revert EscrowNotActive(escrowId);
        if (msg.sender != escrow.buyer && msg.sender != escrow.arbiter) revert UnauthorizedRelease(msg.sender);

        escrow.status = Status.Released;
        usdc.safeTransfer(escrow.seller, escrow.amount);
        emit Released(escrowId, msg.sender, escrow.seller, escrow.amount);
    }

    /// @notice Refund an active escrow to its buyer once its deadline has been reached.
    function refund(uint256 escrowId) external nonReentrant {
        Escrow storage escrow = escrows[escrowId];
        if (escrow.buyer == address(0) || escrow.status != Status.Active) revert EscrowNotActive(escrowId);
        if (msg.sender != escrow.buyer) revert UnauthorizedRefund(msg.sender);
        if (block.timestamp < escrow.deadline) revert RefundTooEarly(escrow.deadline, block.timestamp);

        escrow.status = Status.Refunded;
        usdc.safeTransfer(escrow.buyer, escrow.amount);
        emit Refunded(escrowId, escrow.buyer, escrow.amount);
    }
}
