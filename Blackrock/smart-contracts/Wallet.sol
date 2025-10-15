pragma solidity ^0.8.0;

contract Wallet {
    address public admin;
    mapping(address => uint256) public balances;
    mapping(address => bool) public isActive;

    event Deposit(address indexed user, uint256 amount);
    event Withdrawal(address indexed user, uint256 amount);
    event AccountActivated(address indexed user);
    event AccountDeactivated(address indexed user);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyActive() {
        require(isActive[msg.sender], "Account is not active for trading");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function deposit() external payable {
        require(msg.value > 0, "Deposit amount must be greater than 0");
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value);
    }

    function withdraw(uint256 amount) external onlyActive {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdrawal(msg.sender, amount);
    }

    function activateAccount(address user) external onlyAdmin {
        isActive[user] = true;
        emit AccountActivated(user);
    }

    function deactivateAccount(address user) external onlyAdmin {
        isActive[user] = false;
        emit AccountDeactivated(user);
    }

    function getBalance() external view onlyActive returns (uint256) {
        return balances[msg.sender];
    }
}