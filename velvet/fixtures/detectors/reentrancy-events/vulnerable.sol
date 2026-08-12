// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// Original fixture: events emitted after re-enterable calls.
contract EpochCounter {
    uint256 public epoch;

    event EpochAdvanced(uint256 epoch);
    event EpochSummary(uint256 epoch, uint256 doubled);

    /// VULNERABLE: event value depends on state that re-entry can change.
    function advance(address callback) external {
        epoch += 1;
        (bool ok, ) = callback.call("");
        require(ok, "callback failed");
        emit EpochAdvanced(epoch);
    }

    /// VULNERABLE: value re-read from state after the interaction.
    function advanceTwice(address callback) external {
        epoch += 1;
        (bool ok, ) = callback.call("");
        require(ok, "callback failed");
        emit EpochSummary(epoch, epoch * 2);
    }
}

/// VULNERABLE: event value depends only on the call's own parameter, not
/// contract state -- a reentrant call still interleaves/duplicates the
/// event because a second invocation emits its own (different) value
/// before the first one's external call returns.
contract ParamOnlyEvent {
    event Deposited(uint256 amount);

    function deposit(uint256 amount, address callback) external {
        (bool ok, ) = callback.call("");
        require(ok, "callback failed");
        emit Deposited(amount);
    }
}
