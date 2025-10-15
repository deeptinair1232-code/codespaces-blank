import React from 'react';
import LoadingPage from '../components/LoadingPage';
import MarketMenu from '../components/MarketMenu';
import TradeInterface from '../components/TradeInterface';
import Dashboard from '../components/Dashboard';

const Home: React.FC = () => {
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        // Simulate loading data
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            {loading ? (
                <LoadingPage />
            ) : (
                <>
                    <Dashboard />
                    <MarketMenu />
                    <TradeInterface />
                </>
            )}
        </div>
    );
};

export default Home;