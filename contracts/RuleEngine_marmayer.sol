// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IRuleEngine} from "cmtat/contracts/interfaces/engine/IRuleEngine.sol";

/**
 * @title RuleEngine_marmayer
 * @author marmayer
 * @notice Minimal KYC / whitelist gate implementing CMTAT v3's `IRuleEngine`.
 *
 * @dev CMTAT v3 (`CMTATStandalone`) consults a bound RuleEngine on every value
 *      movement. The transfer path is:
 *        `transfer` / `transferFrom` / `mint` / `burn`
 *          -> `CMTATBaseCommon._checkTransferred(spender, from, to, value)`
 *          -> `ValidationModuleRuleEngine._transferred(...)`
 *          -> `ruleEngine.transferred(from, to, value)`         (spender == 0)
 *             or `ruleEngine.transferred(spender, from, to, value)` (transferFrom)
 *      The engine MUST revert inside `transferred(...)` to block a transfer.
 *      Read paths (`canTransfer`, `canTransferFrom`) are delegated to the engine
 *      too, so a blocked transfer both previews as `false` and reverts on send.
 *
 *      This engine only checks a whitelist (a stand-in for a KYC allowlist).
 *      It is deliberately minimal (per the issue: a mock, NOT CMTA's full
 *      RuleEngine repo). Owner (issuer) manages the whitelist.
 *
 *      Restriction codes: CMTAT reserves codes 1-12 (see
 *      `IERC1404Extend.REJECTED_CODE_BASE`), so this engine uses 20+.
 */
contract RuleEngine_marmayer is IRuleEngine, Ownable {
    /* ============ Restriction codes ============ */
    /// @notice Transfer is authorized.
    uint8 public constant CODE_TRANSFER_OK = 0;
    /// @notice Sender (`from`) is not on the whitelist.
    uint8 public constant CODE_SENDER_NOT_WHITELISTED = 20;
    /// @notice Recipient (`to`) is not on the whitelist.
    uint8 public constant CODE_RECIPIENT_NOT_WHITELISTED = 21;
    /// @notice Spender/operator is not on the whitelist (transferFrom path).
    uint8 public constant CODE_SPENDER_NOT_WHITELISTED = 22;

    /* ============ State ============ */
    mapping(address => bool) private _whitelisted;

    /* ============ Events ============ */
    /// @notice Emitted when an address' whitelist status changes.
    event WhitelistUpdated(address indexed account, bool status);

    /* ============ Errors ============ */
    /// @notice Thrown by `transferred(...)` when a transfer violates the gate.
    error RuleEngine_TransferNotAllowed(address from, address to, uint256 value);
    /// @notice Thrown when trying to whitelist the zero address.
    error RuleEngine_ZeroAddress();
    /// @notice Thrown when batch arrays are inconsistent / empty.
    error RuleEngine_InvalidBatch();

    constructor(address owner_) Ownable(owner_) {}

    /* ============ Whitelist administration (issuer only) ============ */

    /// @notice Add a single address to the KYC whitelist.
    function addToWhitelist(address account) external onlyOwner {
        _setWhitelist(account, true);
    }

    /// @notice Remove a single address from the KYC whitelist.
    function removeFromWhitelist(address account) external onlyOwner {
        // Removal of the zero address is a no-op but harmless; still guard.
        if (account == address(0)) revert RuleEngine_ZeroAddress();
        _whitelisted[account] = false;
        emit WhitelistUpdated(account, false);
    }

    /// @notice Batch add/remove addresses to/from the whitelist.
    /// @param accounts addresses to update
    /// @param status   true to whitelist, false to remove
    function batchSetWhitelist(
        address[] calldata accounts,
        bool status
    ) external onlyOwner {
        uint256 len = accounts.length;
        if (len == 0) revert RuleEngine_InvalidBatch();
        for (uint256 i; i < len; ) {
            if (status) {
                _setWhitelist(accounts[i], true);
            } else {
                if (accounts[i] == address(0)) revert RuleEngine_ZeroAddress();
                _whitelisted[accounts[i]] = false;
                emit WhitelistUpdated(accounts[i], false);
            }
            unchecked {
                ++i;
            }
        }
    }

    /// @notice Returns true if `account` is on the whitelist.
    function isWhitelisted(address account) external view returns (bool) {
        return _whitelisted[account];
    }

    function _setWhitelist(address account, bool status) private {
        if (account == address(0)) revert RuleEngine_ZeroAddress();
        _whitelisted[account] = status;
        emit WhitelistUpdated(account, status);
    }

    /* ============ IERC1404 / IERC1404Extend ============ */

    /**
     * see IRuleEngine (CMTAT v3)
     * @dev address(0) legs (mint from 0, burn to 0) bypass that side's check,
     *      so issuance/redemption to a whitelisted holder is not blocked.
     */
    function detectTransferRestriction(
        address from,
        address to,
        uint256 /*value*/
    ) public view override returns (uint8) {
        if (from != address(0) && !_whitelisted[from]) {
            return CODE_SENDER_NOT_WHITELISTED;
        }
        if (to != address(0) && !_whitelisted[to]) {
            return CODE_RECIPIENT_NOT_WHITELISTED;
        }
        return CODE_TRANSFER_OK;
    }

    /// @dev see IRuleEngine (CMTAT v3)
    function detectTransferRestrictionFrom(
        address spender,
        address from,
        address to,
        uint256 value
    ) public view override returns (uint8) {
        if (spender != address(0) && !_whitelisted[spender]) {
            return CODE_SPENDER_NOT_WHITELISTED;
        }
        return detectTransferRestriction(from, to, value);
    }

    /// @dev see IRuleEngine (CMTAT v3)
    function messageForTransferRestriction(
        uint8 restrictionCode
    ) external pure override returns (string memory) {
        if (restrictionCode == CODE_TRANSFER_OK) {
            return "No restriction";
        } else if (restrictionCode == CODE_SENDER_NOT_WHITELISTED) {
            return "RuleEngine: sender is not whitelisted";
        } else if (restrictionCode == CODE_RECIPIENT_NOT_WHITELISTED) {
            return "RuleEngine: recipient is not whitelisted";
        } else if (restrictionCode == CODE_SPENDER_NOT_WHITELISTED) {
            return "RuleEngine: spender is not whitelisted";
        }
        return "RuleEngine: unknown restriction code";
    }

    /* ============ Compliance read (IERC3643ComplianceRead / IERC7551) ============ */

    /// @dev see IRuleEngine (CMTAT v3)
    function canTransfer(
        address from,
        address to,
        uint256 value
    ) public view override returns (bool) {
        return detectTransferRestriction(from, to, value) == CODE_TRANSFER_OK;
    }

    /// @dev see IRuleEngine (CMTAT v3)
    function canTransferFrom(
        address spender,
        address from,
        address to,
        uint256 value
    ) public view override returns (bool) {
        return
            detectTransferRestrictionFrom(spender, from, to, value) ==
            CODE_TRANSFER_OK;
    }

    /* ============ State hooks — invoked by the bound CMTAT token ============ */

    /**
     * see IRuleEngine (CMTAT v3)
     * @dev transferFrom path. MUST revert to block. View-only (no state to
     *      update in this minimal gate).
     */
    function transferred(
        address spender,
        address from,
        address to,
        uint256 value
    ) external view override {
        if (!canTransferFrom(spender, from, to, value)) {
            revert RuleEngine_TransferNotAllowed(from, to, value);
        }
    }

    /**
     * see IRuleEngine (CMTAT v3)
     * @dev direct transfer / mint / burn path (spender == address(0)).
     */
    function transferred(
        address from,
        address to,
        uint256 value
    ) external view override {
        if (!canTransfer(from, to, value)) {
            revert RuleEngine_TransferNotAllowed(from, to, value);
        }
    }
}
