// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Fixture for ElementaryTypeNameExpression parsing (expr_parser.py
// _parse_elementary_type_name_expr). `type(T)` puts an elementary type
// name directly in expression position, which is what previously hit
// the undefined `type_name_node` NameError for dict-shaped `typeName`.

contract TypeExpr {
    function maxUint() external pure returns (uint256) {
        return type(uint256).max;
    }

    function minInt() external pure returns (int256) {
        return type(int256).min;
    }
}
