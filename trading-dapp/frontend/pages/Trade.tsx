import React, { useState, useEffect } from 'react';
import TradingInterface from '../components/TradingInterface';
import LoadingPage from '../components/LoadingPage';

const Trade = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            // Simulate data fetching
            await new Promise(resolve => setTimeout(resolve, 2000));
            setLoading(false);
        };

        loadData();
    }, []);

    return (
        <>
            {loading ? <LoadingPage /> : <TradingInterface />}
        </>
    );
};

export default Trade;