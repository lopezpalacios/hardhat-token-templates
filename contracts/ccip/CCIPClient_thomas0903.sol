// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC165} from "@openzeppelin/contracts/utils/introspection/IERC165.sol";

/// @notice Minimal source-compatible subset of the Chainlink CCIP v1.6 client types.
/// @dev The struct layouts and EVM extra-args tag match Chainlink CCIP v1.6.
library CCIPClientThomas0903 {
    bytes4 internal constant EVM_EXTRA_ARGS_V2_TAG = 0x181dcf10;

    struct EVMTokenAmount {
        address token;
        uint256 amount;
    }

    struct EVM2AnyMessage {
        bytes receiver;
        bytes data;
        EVMTokenAmount[] tokenAmounts;
        address feeToken;
        bytes extraArgs;
    }

    struct Any2EVMMessage {
        bytes32 messageId;
        uint64 sourceChainSelector;
        bytes sender;
        bytes data;
        EVMTokenAmount[] destTokenAmounts;
    }

    struct EVMExtraArgsV2 {
        uint256 gasLimit;
        bool allowOutOfOrderExecution;
    }

    function argsToBytes(
        EVMExtraArgsV2 memory extraArgs
    ) internal pure returns (bytes memory) {
        return abi.encodeWithSelector(EVM_EXTRA_ARGS_V2_TAG, extraArgs);
    }
}

interface ICCIPRouterThomas0903 {
    function isChainSupported(
        uint64 chainSelector
    ) external view returns (bool);

    function getFee(
        uint64 destinationChainSelector,
        CCIPClientThomas0903.EVM2AnyMessage memory message
    ) external view returns (uint256 fee);

    function ccipSend(
        uint64 destinationChainSelector,
        CCIPClientThomas0903.EVM2AnyMessage calldata message
    ) external payable returns (bytes32 messageId);
}

interface IAny2EVMMessageReceiverThomas0903 is IERC165 {
    function ccipReceive(
        CCIPClientThomas0903.Any2EVMMessage calldata message
    ) external;
}
