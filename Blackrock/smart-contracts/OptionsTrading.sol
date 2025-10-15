// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract OptionsTrading {
    struct Trade {
        address trader;
        uint256 amount;
        uint256 strikePrice;
        uint256 expiration;
        bool isCall;
        bool isActive;
        bool isWin;
    }

    mapping(address => Trade[]) public trades;
    mapping(address => uint256) public balances;
    address public admin;

    event TradeExecuted(address indexed trader, uint256 amount, uint256 strikePrice, uint256 expiration, bool isCall);
    event TradeSettled(address indexed trader, uint256 tradeIndex, bool isWin);
    event Deposit(address indexed user, uint256 amount);
    event Withdrawal(address indexed user, uint256 amount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Not an admin");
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

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdrawal(msg.sender, amount);
    }

    function executeTrade(uint256 amount, uint256 strikePrice, uint256 expiration, bool isCall) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;

        Trade memory newTrade = Trade({
            trader: msg.sender,
            amount: amount,
            strikePrice: strikePrice,
            expiration: expiration,
            isCall: isCall,
            isActive: true,
            isWin: false
        });

        trades[msg.sender].push(newTrade);
        emit TradeExecuted(msg.sender, amount, strikePrice, expiration, isCall);
    }

    function settleTrade(address trader, uint256 tradeIndex, bool isWin) external onlyAdmin {
        Trade storage trade = trades[trader][tradeIndex];
        require(trade.isActive, "Trade is not active");
        trade.isActive = false;
        trade.isWin = isWin;

        if (isWin) {
            balances[trader] += trade.amount * 2; // Example payout logic
        }

        emit TradeSettled(trader, tradeIndex, isWin);
    }

    function getTradeCount(address trader) external view returns (uint256) {
        return trades[trader].length;
    }

    function getBalance(address trader) external view returns (uint256) {
        return balances[trader];
    }
}