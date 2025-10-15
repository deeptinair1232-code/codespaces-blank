// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./Wallet.sol";
import "./AdminControl.sol";

contract ArbitrageTrading {
    address public admin;
    Wallet public wallet;
    AdminControl public adminControl;

    struct Trade {
        uint256 id;
        address trader;
        uint256 amount;
        bool isLong;
        uint256 duration;
        uint256 entryPrice;
        uint256 exitPrice;
        bool executed;
        bool successful;
    }

    mapping(uint256 => Trade) public trades;
    uint256 public tradeCount;

    event TradeExecuted(uint256 tradeId, address trader, bool successful);
    event TradeCreated(uint256 tradeId, address trader, uint256 amount, bool isLong, uint256 duration);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Not authorized");
        _;
    }

    modifier onlyTrader() {
        require(adminControl.isTrader(msg.sender), "Not a trader");
        _;
    }

    constructor(address _wallet, address _adminControl) {
        admin = msg.sender;
        wallet = Wallet(_wallet);
        adminControl = AdminControl(_adminControl);
    }

    function createTrade(uint256 amount, bool isLong, uint256 duration) external onlyTrader {
        require(amount > 0, "Amount must be greater than zero");
        require(duration == 60 || duration == 120 || duration == 180 || duration == 360, "Invalid duration");

        tradeCount++;
        trades[tradeCount] = Trade(tradeCount, msg.sender, amount, isLong, duration, 0, 0, false, false);
        
        emit TradeCreated(tradeCount, msg.sender, amount, isLong, duration);
    }

    function executeTrade(uint256 tradeId, uint256 entryPrice, uint256 exitPrice) external onlyAdmin {
        Trade storage trade = trades[tradeId];
        require(!trade.executed, "Trade already executed");

        trade.entryPrice = entryPrice;
        trade.exitPrice = exitPrice;
        trade.executed = true;
        trade.successful = (trade.isLong && exitPrice > entryPrice) || (!trade.isLong && exitPrice < entryPrice);

        emit TradeExecuted(tradeId, trade.trader, trade.successful);
    }

    function getTrade(uint256 tradeId) external view returns (Trade memory) {
        return trades[tradeId];
    }
}