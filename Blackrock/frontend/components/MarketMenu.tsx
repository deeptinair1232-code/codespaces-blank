import React from 'react';

const MarketMenu = () => {
    const cryptoPairs = [
        'BTC/USDT', 'ETH/USDT', 'XRP/USDT', 'LTC/USDT', 'BCH/USDT',
        'ADA/USDT', 'DOT/USDT', 'LINK/USDT', 'SOL/USDT', 'MATIC/USDT',
        'DOGE/USDT', 'TRX/USDT', 'AVAX/USDT', 'XLM/USDT', 'FIL/USDT',
        'SHIB/USDT', 'VET/USDT', 'EOS/USDT', 'THETA/USDT', 'ALGO/USDT',
        'ICP/USDT', 'HBAR/USDT', 'LDO/USDT', 'SAND/USDT', 'AAVE/USDT',
        'CRV/USDT', 'FTM/USDT', 'ZEC/USDT', 'XMR/USDT', 'NEAR/USDT'
    ];

    return (
        <div className="market-menu">
            <h2>Market Menu</h2>
            <ul>
                {cryptoPairs.map(pair => (
                    <li key={pair}>{pair}</li>
                ))}
            </ul>
            <div className="trade-options">
                <h3>Trade Options</h3>
                <ul>
                    <li>60 seconds</li>
                    <li>120 seconds</li>
                    <li>180 seconds</li>
                    <li>360 seconds</li>
                </ul>
            </div>
        </div>
    );
};

export default MarketMenu;