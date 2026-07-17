// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title Linear USDC payment streams
/// @notice Amounts use USDC base units: 1 USDC = 1_000_000.
contract UsdcStream_nutemmax is ReentrancyGuard {
    using SafeERC20 for IERC20;

    enum Status {
        Active,
        Cancelled
    }

    struct Stream {
        address payer;
        address payee;
        uint256 totalAmount;
        uint256 withdrawnAmount;
        uint64 startTime;
        uint64 endTime;
        Status status;
    }

    IERC20 public immutable usdc;
    uint256 public nextStreamId;
    mapping(uint256 streamId => Stream stream) public streams;

    error ZeroAddress();
    error ZeroAmount();
    error InvalidTimeRange(uint64 startTime, uint64 endTime);
    error StreamNotActive(uint256 streamId);
    error UnauthorizedWithdraw(address caller);
    error UnauthorizedCancel(address caller);
    error NothingToWithdraw(uint256 streamId);

    event StreamCreated(
        uint256 indexed streamId,
        address indexed payer,
        address indexed payee,
        uint256 totalAmount,
        uint64 startTime,
        uint64 endTime
    );
    event Withdrawn(uint256 indexed streamId, address indexed payee, uint256 amount);
    event Cancelled(uint256 indexed streamId, address indexed payer, uint256 payeeAmount, uint256 payerAmount);

    constructor(address usdc_) {
        if (usdc_ == address(0)) revert ZeroAddress();
        usdc = IERC20(usdc_);
    }

    function createStream(address payee, uint256 totalAmount, uint64 startTime, uint64 endTime)
        external
        nonReentrant
        returns (uint256 streamId)
    {
        if (payee == address(0)) revert ZeroAddress();
        if (totalAmount == 0) revert ZeroAmount();
        if (startTime < block.timestamp || endTime <= startTime) revert InvalidTimeRange(startTime, endTime);

        streamId = nextStreamId++;
        streams[streamId] = Stream({
            payer: msg.sender,
            payee: payee,
            totalAmount: totalAmount,
            withdrawnAmount: 0,
            startTime: startTime,
            endTime: endTime,
            status: Status.Active
        });

        usdc.safeTransferFrom(msg.sender, address(this), totalAmount);
        emit StreamCreated(streamId, msg.sender, payee, totalAmount, startTime, endTime);
    }

    function vestedAmount(uint256 streamId) public view returns (uint256) {
        Stream storage stream = streams[streamId];
        if (stream.payer == address(0) || stream.status != Status.Active) revert StreamNotActive(streamId);
        return _vestedAmount(stream, block.timestamp);
    }

    function withdrawableAmount(uint256 streamId) public view returns (uint256) {
        Stream storage stream = streams[streamId];
        if (stream.payer == address(0) || stream.status != Status.Active) revert StreamNotActive(streamId);
        return _vestedAmount(stream, block.timestamp) - stream.withdrawnAmount;
    }

    function withdraw(uint256 streamId) external nonReentrant {
        Stream storage stream = streams[streamId];
        if (stream.payer == address(0) || stream.status != Status.Active) revert StreamNotActive(streamId);
        if (msg.sender != stream.payee) revert UnauthorizedWithdraw(msg.sender);

        uint256 amount = _vestedAmount(stream, block.timestamp) - stream.withdrawnAmount;
        if (amount < 1) revert NothingToWithdraw(streamId);

        stream.withdrawnAmount += amount;
        usdc.safeTransfer(stream.payee, amount);
        emit Withdrawn(streamId, stream.payee, amount);
    }

    function cancelStream(uint256 streamId) external nonReentrant {
        Stream storage stream = streams[streamId];
        if (stream.payer == address(0) || stream.status != Status.Active) revert StreamNotActive(streamId);
        if (msg.sender != stream.payer) revert UnauthorizedCancel(msg.sender);

        uint256 vested = _vestedAmount(stream, block.timestamp);
        uint256 payeeAmount = vested - stream.withdrawnAmount;
        uint256 payerAmount = stream.totalAmount - vested;

        stream.status = Status.Cancelled;
        stream.withdrawnAmount = vested;

        usdc.safeTransfer(stream.payee, payeeAmount);
        usdc.safeTransfer(stream.payer, payerAmount);
        emit Cancelled(streamId, stream.payer, payeeAmount, payerAmount);
    }

    function _vestedAmount(Stream storage stream, uint256 timestamp) private view returns (uint256) {
        if (timestamp <= stream.startTime) return 0;
        if (timestamp >= stream.endTime) return stream.totalAmount;

        uint256 elapsed = timestamp - stream.startTime;
        uint256 duration = stream.endTime - stream.startTime;
        return (stream.totalAmount * elapsed) / duration;
    }
}
