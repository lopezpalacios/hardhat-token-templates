// SPDX-License-Identifier: MPL-2.0
pragma solidity ^0.8.28;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IDocumentEngine} from "cmtat/contracts/interfaces/engine/IDocumentEngine.sol";

/// @title Minimal owner-managed ERC-1643 document engine for issue #27 experiments
/// @notice Experimental only; it has not been audited for production use.
contract DocumentEngineThomas0903 is IDocumentEngine, Ownable {
    struct DocumentInput {
        string name;
        string uri;
        bytes32 documentHash;
    }

    error DocumentNameEmpty();
    error DocumentDoesNotExist(string name);

    event DocumentUpdated(string indexed name, string uri, bytes32 documentHash, uint256 lastModified);
    event DocumentRemoved(string indexed name);

    mapping(string name => Document document) private _documents;
    mapping(string name => uint256 indexPlusOne) private _documentIndexes;
    string[] private _documentNames;

    constructor(address owner_) Ownable(owner_) {}

    function setDocument(DocumentInput calldata input) external onlyOwner {
        if (bytes(input.name).length == 0) revert DocumentNameEmpty();

        if (_documentIndexes[input.name] == 0) {
            _documentNames.push(input.name);
            _documentIndexes[input.name] = _documentNames.length;
        }

        uint256 modifiedAt = block.timestamp;
        _documents[input.name] = Document({
            uri: input.uri,
            documentHash: input.documentHash,
            lastModified: modifiedAt
        });

        emit DocumentUpdated(input.name, input.uri, input.documentHash, modifiedAt);
    }

    function removeDocument(string calldata name) external onlyOwner {
        uint256 indexPlusOne = _documentIndexes[name];
        if (indexPlusOne == 0) revert DocumentDoesNotExist(name);

        uint256 index = indexPlusOne - 1;
        uint256 lastIndex = _documentNames.length - 1;
        if (index != lastIndex) {
            string memory movedName = _documentNames[lastIndex];
            _documentNames[index] = movedName;
            _documentIndexes[movedName] = indexPlusOne;
        }

        _documentNames.pop();
        delete _documentIndexes[name];
        delete _documents[name];

        emit DocumentRemoved(name);
    }

    function getDocument(string memory name) external view returns (Document memory) {
        return _documents[name];
    }

    function getAllDocuments() external view returns (string[] memory) {
        return _documentNames;
    }
}
