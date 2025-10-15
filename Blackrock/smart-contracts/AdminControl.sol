// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract AdminControl {
    address public admin;
    mapping(address => bool) public isActive;
    mapping(address => bool) public hasApprovedDeposit;

    event AccountActivated(address indexed user);
    event AccountDeactivated(address indexed user);
    event DepositApproved(address indexed user, uint256 amount);
    event DepositRejected(address indexed user, uint256 amount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender; // Set the contract deployer as the admin
    }

    function activateAccount(address user) external onlyAdmin {
        isActive[user] = true;
        emit AccountActivated(user);
    }

    function deactivateAccount(address user) external onlyAdmin {
        isActive[user] = false;
        emit AccountDeactivated(user);
    }

    function approveDeposit(address user, uint256 amount) external onlyAdmin {
        hasApprovedDeposit[user] = true;
        emit DepositApproved(user, amount);
    }

    function rejectDeposit(address user, uint256 amount) external onlyAdmin {
        hasApprovedDeposit[user] = false;
        emit DepositRejected(user, amount);
    }
}