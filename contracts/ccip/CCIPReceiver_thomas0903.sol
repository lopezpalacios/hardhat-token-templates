// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC165} from "@openzeppelin/contracts/utils/introspection/IERC165.sol";
import {ERC165} from "@openzeppelin/contracts/utils/introspection/ERC165.sol";
import {
    CCIPClientThomas0903,
    IAny2EVMMessageReceiverThomas0903
} from "./CCIPClient_thomas0903.sol";

/// @dev Minimal source-compatible Chainlink CCIPReceiver base.
abstract contract CCIPReceiverBaseThomas0903 is
    IAny2EVMMessageReceiverThomas0903,
    ERC165
{
    error InvalidRouter(address router);

    address private immutable _router;

    constructor(address router_) {
        if (router_ == address(0)) revert InvalidRouter(router_);
        _router = router_;
    }

    function getRouter() public view returns (address) {
        return _router;
    }

    function ccipReceive(
        CCIPClientThomas0903.Any2EVMMessage calldata message
    ) external virtual override {
        if (msg.sender != _router) revert InvalidRouter(msg.sender);
        _ccipReceive(message);
    }

    function _ccipReceive(
        CCIPClientThomas0903.Any2EVMMessage memory message
    ) internal virtual;

    function supportsInterface(
        bytes4 interfaceId
    ) public view virtual override(ERC165, IERC165) returns (bool) {
        return
            interfaceId ==
            type(IAny2EVMMessageReceiverThomas0903).interfaceId ||
            super.supportsInterface(interfaceId);
    }
}

/// @title Chainlink CCIP programmable token-transfer receiver
/// @notice Accepts messages only from the configured route, sender, and token.
contract CCIPReceiverThomas0903 is
    CCIPReceiverBaseThomas0903,
    Ownable
{
    error WrongSource(uint64 observed);
    error SenderNotAllowed(address sender);
    error MalformedTokenArray(uint256 length);
    error WrongToken(address token);
    error DuplicateMessage(bytes32 messageId);
    error EmptyPayload();
    error InvalidSenderEncoding();

    struct MessageRecord {
        string message;
        address token;
        uint256 amount;
        address sourceSender;
        uint64 sourceSelector;
        bool received;
    }

    uint64 public immutable expectedSourceSelector;
    address public immutable expectedToken;
    mapping(address => bool) public allowedSenders;
    mapping(bytes32 => MessageRecord) private _messages;
    bytes32 public lastMessageId;

    event SenderAllowed(address indexed sender, bool allowed);
    event MessageReceived(
        bytes32 indexed messageId,
        string message,
        address indexed token,
        uint256 amount,
        address indexed sourceSender,
        uint64 sourceSelector
    );

    constructor(
        address router_,
        uint64 sourceSelector_,
        address token_
    ) CCIPReceiverBaseThomas0903(router_) Ownable(msg.sender) {
        if (token_ == address(0)) revert WrongToken(token_);
        expectedSourceSelector = sourceSelector_;
        expectedToken = token_;
    }

    function setSenderAllowed(
        address sender,
        bool allowed
    ) external onlyOwner {
        if (sender == address(0)) revert SenderNotAllowed(sender);
        allowedSenders[sender] = allowed;
        emit SenderAllowed(sender, allowed);
    }

    function getMessage(
        bytes32 messageId
    ) external view returns (MessageRecord memory) {
        return _messages[messageId];
    }

    function _ccipReceive(
        CCIPClientThomas0903.Any2EVMMessage memory incoming
    ) internal override {
        if (_messages[incoming.messageId].received) {
            revert DuplicateMessage(incoming.messageId);
        }
        if (incoming.sourceChainSelector != expectedSourceSelector) {
            revert WrongSource(incoming.sourceChainSelector);
        }
        if (incoming.sender.length != 32) revert InvalidSenderEncoding();

        address sourceSender = abi.decode(incoming.sender, (address));
        if (!allowedSenders[sourceSender]) {
            revert SenderNotAllowed(sourceSender);
        }
        if (incoming.destTokenAmounts.length != 1) {
            revert MalformedTokenArray(incoming.destTokenAmounts.length);
        }

        CCIPClientThomas0903.EVMTokenAmount memory delivered = incoming
            .destTokenAmounts[0];
        if (delivered.token != expectedToken) {
            revert WrongToken(delivered.token);
        }
        if (incoming.data.length == 0) revert EmptyPayload();

        MessageRecord memory record = MessageRecord({
            message: string(incoming.data),
            token: delivered.token,
            amount: delivered.amount,
            sourceSender: sourceSender,
            sourceSelector: incoming.sourceChainSelector,
            received: true
        });
        _messages[incoming.messageId] = record;
        lastMessageId = incoming.messageId;

        emit MessageReceived(
            incoming.messageId,
            record.message,
            record.token,
            record.amount,
            record.sourceSender,
            record.sourceSelector
        );
    }
}
