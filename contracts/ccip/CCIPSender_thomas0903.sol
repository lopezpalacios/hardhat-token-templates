// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {
    CCIPClientThomas0903,
    ICCIPRouterThomas0903
} from "./CCIPClient_thomas0903.sol";

/// @title Chainlink CCIP programmable token-transfer sender
/// @notice Sends one UTF-8 message and one token amount, paying the quoted fee in LINK.
contract CCIPSenderThomas0903 is Ownable {
    using SafeERC20 for IERC20;

    error EmptyMessage();
    error MessageTooLong(uint256 length);
    error ZeroAmount();
    error UnsafeGasLimit(uint256 gasLimit);
    error UnsupportedDestination(uint64 selector);
    error InsufficientBalance(
        address token,
        uint256 available,
        uint256 required
    );
    error InvalidAddress();
    error UnsupportedRecoveryToken(address token);

    uint256 public constant MIN_GAS_LIMIT = 50_000;
    uint256 public constant MAX_GAS_LIMIT = 500_000;

    ICCIPRouterThomas0903 public immutable router;
    IERC20 public immutable linkToken;
    IERC20 public immutable ccipToken;
    uint64 public immutable destinationSelector;
    address public immutable receiver;

    event MessageSent(
        bytes32 indexed messageId,
        uint256 fee,
        address indexed receiver,
        address indexed token,
        uint256 amount,
        uint64 destinationSelector,
        string message
    );
    event Recovered(address indexed token, address indexed to, uint256 amount);

    constructor(
        address router_,
        address link_,
        address token_,
        uint64 destinationSelector_,
        address receiver_
    ) Ownable(msg.sender) {
        if (
            router_ == address(0) ||
            link_ == address(0) ||
            token_ == address(0) ||
            receiver_ == address(0)
        ) revert InvalidAddress();

        router = ICCIPRouterThomas0903(router_);
        linkToken = IERC20(link_);
        ccipToken = IERC20(token_);
        destinationSelector = destinationSelector_;
        receiver = receiver_;
    }

    function quote(
        string calldata text,
        uint256 amount,
        uint256 gasLimit
    ) external view returns (uint256) {
        _validate(text, amount, gasLimit);
        return
            router.getFee(
                destinationSelector,
                _message(text, amount, gasLimit)
            );
    }

    function send(
        string calldata text,
        uint256 amount,
        uint256 gasLimit
    ) external onlyOwner returns (bytes32 messageId) {
        _validate(text, amount, gasLimit);
        CCIPClientThomas0903.EVM2AnyMessage memory message = _message(
            text,
            amount,
            gasLimit
        );
        uint256 fee = router.getFee(destinationSelector, message);
        uint256 linkBalance = linkToken.balanceOf(address(this));
        uint256 tokenBalance = ccipToken.balanceOf(address(this));

        if (linkBalance < fee) {
            revert InsufficientBalance(
                address(linkToken),
                linkBalance,
                fee
            );
        }
        if (tokenBalance < amount) {
            revert InsufficientBalance(
                address(ccipToken),
                tokenBalance,
                amount
            );
        }

        linkToken.forceApprove(address(router), fee);
        ccipToken.forceApprove(address(router), amount);
        messageId = router.ccipSend(destinationSelector, message);

        emit MessageSent(
            messageId,
            fee,
            receiver,
            address(ccipToken),
            amount,
            destinationSelector,
            text
        );
    }

    function recoverToken(
        address token,
        address to,
        uint256 amount
    ) external onlyOwner {
        if (to == address(0)) revert InvalidAddress();
        if (
            token != address(linkToken) &&
            token != address(ccipToken)
        ) revert UnsupportedRecoveryToken(token);
        IERC20(token).safeTransfer(to, amount);
        emit Recovered(token, to, amount);
    }

    function recoverNative(
        address payable to,
        uint256 amount
    ) external onlyOwner {
        if (to == address(0)) revert InvalidAddress();
        (bool ok, ) = to.call{value: amount}("");
        require(ok, "native recovery failed");
        emit Recovered(address(0), to, amount);
    }

    receive() external payable {}

    function _validate(
        string calldata text,
        uint256 amount,
        uint256 gasLimit
    ) private view {
        uint256 length = bytes(text).length;
        if (length == 0) revert EmptyMessage();
        if (length > 256) revert MessageTooLong(length);
        if (amount == 0) revert ZeroAmount();
        if (gasLimit < MIN_GAS_LIMIT || gasLimit > MAX_GAS_LIMIT) {
            revert UnsafeGasLimit(gasLimit);
        }
        if (!router.isChainSupported(destinationSelector)) {
            revert UnsupportedDestination(destinationSelector);
        }
    }

    function _message(
        string calldata text,
        uint256 amount,
        uint256 gasLimit
    )
        private
        view
        returns (CCIPClientThomas0903.EVM2AnyMessage memory message)
    {
        CCIPClientThomas0903.EVMTokenAmount[]
            memory tokens = new CCIPClientThomas0903.EVMTokenAmount[](1);
        tokens[0] = CCIPClientThomas0903.EVMTokenAmount({
            token: address(ccipToken),
            amount: amount
        });
        message = CCIPClientThomas0903.EVM2AnyMessage({
            receiver: abi.encode(receiver),
            data: bytes(text),
            tokenAmounts: tokens,
            feeToken: address(linkToken),
            extraArgs: CCIPClientThomas0903.argsToBytes(
                CCIPClientThomas0903.EVMExtraArgsV2({
                    gasLimit: gasLimit,
                    allowOutOfOrderExecution: true
                })
            )
        });
    }
}
