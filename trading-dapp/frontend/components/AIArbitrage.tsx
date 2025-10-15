import React, { useEffect, useState } from 'react';

const AIArbitrage = () => {
    const [arbitrageData, setArbitrageData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArbitrageData = async () => {
            try {
                const response = await fetch('/api/arbitrage/data');
                const data = await response.json();
                setArbitrageData(data);
            } catch (error) {
                console.error('Error fetching arbitrage data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchArbitrageData();
    }, []);

    const handleStartArbitrage = async () => {
        try {
            await fetch('/api/arbitrage/start', { method: 'POST' });
            alert('Arbitrage trading started!');
        } catch (error) {
            console.error('Error starting arbitrage:', error);
        }
    };

    const handleStopArbitrage = async () => {
        try {
            await fetch('/api/arbitrage/stop', { method: 'POST' });
            alert('Arbitrage trading stopped!');
        } catch (error) {
            console.error('Error stopping arbitrage:', error);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>AI Arbitrage Trading</h2>
            <pre>{JSON.stringify(arbitrageData, null, 2)}</pre>
            <button onClick={handleStartArbitrage}>Start Arbitrage</button>
            <button onClick={handleStopArbitrage}>Stop Arbitrage</button>
        </div>
    );
};

export default AIArbitrage;