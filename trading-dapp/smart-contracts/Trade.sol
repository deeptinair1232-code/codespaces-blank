pragma solidity ^0.8.0;

contract Trade {
    enum TradeStatus { Pending, Completed, Canceled }

    struct TradeDetails {
        uint256 id;
        address user;
        uint256 amount;
        TradeStatus status;
    }

    mapping(uint256 => TradeDetails) public trades;
    uint256 public tradeCount;

    event TradeCreated(uint256 id, address user, uint256 amount);
    event TradeUpdated(uint256 id, TradeStatus status);

    function createTrade(uint256 _amount) external {
        tradeCount++;
        trades[tradeCount] = TradeDetails(tradeCount, msg.sender, _amount, TradeStatus.Pending);
        emit TradeCreated(tradeCount, msg.sender, _amount);
    }

    function updateTrade(uint256 _tradeId, TradeStatus _status) external {
        require(_tradeId > 0 && _tradeId <= tradeCount, "Trade does not exist");
        trades[_tradeId].status = _status;
        emit TradeUpdated(_tradeId, _status);
    }

    function getTrade(uint256 _tradeId) external view returns (TradeDetails memory) {
        require(_tradeId > 0 && _tradeId <= tradeCount, "Trade does not exist");
        return trades[_tradeId];
    }
}