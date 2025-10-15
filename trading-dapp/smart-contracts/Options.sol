pragma solidity ^0.8.0;

contract Options {
    struct Option {
        uint256 id;
        address owner;
        uint256 tradeId;
        string optionType; // e.g., "call" or "put"
        uint256 strikePrice;
        uint256 expirationDate;
        bool exercised;
    }

    mapping(uint256 => Option) public options;
    uint256 public optionCount;

    event OptionCreated(uint256 id, address owner, uint256 tradeId, string optionType, uint256 strikePrice, uint256 expirationDate);
    event OptionExercised(uint256 id);

    function createOption(uint256 _tradeId, string memory _optionType, uint256 _strikePrice, uint256 _expirationDate) public {
        optionCount++;
        options[optionCount] = Option(optionCount, msg.sender, _tradeId, _optionType, _strikePrice, _expirationDate, false);
        emit OptionCreated(optionCount, msg.sender, _tradeId, _optionType, _strikePrice, _expirationDate);
    }

    function exerciseOption(uint256 _id) public {
        Option storage option = options[_id];
        require(msg.sender == option.owner, "Not the owner of the option");
        require(block.timestamp < option.expirationDate, "Option has expired");
        require(!option.exercised, "Option already exercised");

        option.exercised = true;
        emit OptionExercised(_id);
    }

    function getOption(uint256 _id) public view returns (Option memory) {
        return options[_id];
    }
}