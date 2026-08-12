// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// SAFE fixture: the timestamp is only *recorded*, never used in a
/// comparison or condition that gates logic (catalog §7.39).
contract SafeTimed {
    uint256 public deadline;

    constructor() {
        deadline = block.timestamp + 30 days;
    }

    /// SAFE: recording a timestamp-derived value is not a comparison.
    function touch() external {
        deadline = block.timestamp + 30 days;
    }

    /// SAFE: returning a stored value performs no timestamp comparison.
    function timeLeft() external view returns (uint256) {
        return deadline;
    }

    /// SAFE: `_vested`'s parameter is timestamp-derived at one call site but
    /// arbitrary caller input at the other, so it must not be treated as
    /// always-tainted -- that would misattribute `checkAsOf`'s comparison to
    /// block.timestamp when it's really just comparing caller-supplied input.
    function vestedNow() external view returns (bool) {
        return _vested(block.timestamp);
    }

    function checkAsOf(uint256 asOf) external view returns (bool) {
        return _vested(asOf);
    }

    function _vested(uint256 at) internal view returns (bool) {
        return at >= deadline;
    }
}
