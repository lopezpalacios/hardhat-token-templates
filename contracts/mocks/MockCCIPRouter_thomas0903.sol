// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {
    CCIPClientThomas0903,
    ICCIPRouterThomas0903,
    IAny2EVMMessageReceiverThomas0903
} from "../ccip/CCIPClient_thomas0903.sol";

/// @dev Test-only router stand-in. It does not model Chainlink DON or RMN security.
contract MockCCIPRouterThomas0903 is ICCIPRouterThomas0903 {
    using SafeERC20 for IERC20;

    uint256 public fee = 0.1 ether;
    uint256 public nonce;
    mapping(uint64 => bool) public supported;

    function setSupported(uint64 selector, bool value) external {
        supported[selector] = value;
    }

    function isChainSupported(
        uint64 selector
    ) external view returns (bool) {
        return supported[selector];
    }

    function getFee(
        uint64,
        CCIPClientThomas0903.EVM2AnyMessage memory
    ) external view returns (uint256) {
        return fee;
    }

    function ccipSend(
        uint64 selector,
        CCIPClientThomas0903.EVM2AnyMessage calldata message
    ) external payable returns (bytes32 messageId) {
        require(supported[selector], "unsupported selector");
        IERC20(message.feeToken).safeTransferFrom(msg.sender, address(this), fee);
        for (uint256 i = 0; i < message.tokenAmounts.length; i++) {
            IERC20(message.tokenAmounts[i].token).safeTransferFrom(
                msg.sender,
                address(this),
                message.tokenAmounts[i].amount
            );
        }
        messageId = keccak256(
            abi.encode(block.chainid, msg.sender, selector, ++nonce, message.data)
        );
    }

    function deliver(
        address receiver,
        bytes32 messageId,
        uint64 sourceSelector,
        address sourceSender,
        address token,
        uint256 amount,
        string calldata text
    ) external {
        IERC20(token).safeTransfer(receiver, amount);
        CCIPClientThomas0903.EVMTokenAmount[]
            memory amounts = new CCIPClientThomas0903.EVMTokenAmount[](1);
        amounts[0] = CCIPClientThomas0903.EVMTokenAmount({
            token: token,
            amount: amount
        });
        IAny2EVMMessageReceiverThomas0903(receiver).ccipReceive(
            CCIPClientThomas0903.Any2EVMMessage({
                messageId: messageId,
                sourceChainSelector: sourceSelector,
                sender: abi.encode(sourceSender),
                data: bytes(text),
                destTokenAmounts: amounts
            })
        );
    }
}
