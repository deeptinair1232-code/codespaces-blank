pragma solidity ^0.8.0;

contract Arbitrage {
    address public owner;
    mapping(address => uint256) public balances;

    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);
    event ArbitrageExecuted(address indexed user, uint256 profit);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not the contract owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function deposit() external payable {
        require(msg.value > 0, "Deposit amount must be greater than 0");
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value);
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdraw(msg.sender, amount);
    }

    function executeArbitrage(address[] memory tokens, uint256[] memory amounts) external onlyOwner {
        // Logic for executing arbitrage trading
        uint256 profit = 0; // Placeholder for profit calculation

        // Emit event after executing arbitrage
        emit ArbitrageExecuted(msg.sender, profit);
    }

    function getBalance() external view returns (uint256) {
        return balances[msg.sender];
    }
}