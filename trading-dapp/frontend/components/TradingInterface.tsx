import React, { useState, useEffect } from 'react';
import DepositWithdraw from './DepositWithdraw';
import OptionsTrading from './OptionsTrading';
import AIArbitrage from './AIArbitrage';
import SupportContact from './SupportContact';
import LoadingPage from './LoadingPage';

const TradingInterface = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate data fetching
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000); // 2 seconds loading time

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <LoadingPage />;
    }

    return (
        <div className="trading-interface">
            <h1>Trading Interface</h1>
            <DepositWithdraw />
            <OptionsTrading />
            <AIArbitrage />
            <SupportContact />
        </div>
    );
};

export default TradingInterface;