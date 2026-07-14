// SPDX-License-Identifier: MPL-2.0
pragma solidity ^0.8.20;

// Force Hardhat to compile the CMTAT deployment targets so their
// artifacts are available to Ignition modules and tests.
import {CMTATStandalone} from "cmtat/contracts/deployment/CMTATStandalone.sol";
