import React, { useState, useEffect } from 'react';

const TradeInterface = () => {
    const [tradeDuration, setTradeDuration] = useState(60);
    const [tradeType, setTradeType] = useState('long');
    const [tradeAmount, setTradeAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleTrade = () => {
        setLoading(true);
        // Logic to execute trade goes here
        // Simulate trade execution
        setTimeout(() => {
            setLoading(false);
            setMessage(`Trade executed: ${tradeType} for ${tradeAmount} USDT at ${tradeDuration} seconds.`);
        }, 2000);
    };

    return (
        <div className="trade-interface">
            <h2>Trade Interface</h2>
            {loading && <p>Loading...</p>}
            {message && <p>{message}</p>}
            <div>
                <label>
                    Trade Amount (USDT):
                    <input
                        type="number"
                        value={tradeAmount}
                        onChange={(e) => setTradeAmount(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Trade Type:
                    <select value={tradeType} onChange={(e) => setTradeType(e.target.value)}>
                        <option value="long">Long</option>
                        <option value="short">Short</option>
                    </select>
                </label>
            </div>
            <div>
                <label>
                    Trade Duration:
                    <select value={tradeDuration} onChange={(e) => setTradeDuration(Number(e.target.value))}>
                        <option value={60}>60 seconds</option>
                        <option value={120}>120 seconds</option>
                        <option value={180}>180 seconds</option>
                        <option value={360}>360 seconds</option>
                    </select>
                </label>
            </div>
            <button onClick={handleTrade} disabled={loading || !tradeAmount}>
                Start Trade
            </button>
        </div>
    );
};

export default TradeInterface;