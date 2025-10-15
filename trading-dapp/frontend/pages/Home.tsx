import React from 'react';
import TradingInterface from '../components/TradingInterface';
import LoadingPage from '../components/LoadingPage';
import DepositWithdraw from '../components/DepositWithdraw';
import OptionsTrading from '../components/OptionsTrading';
import AIArbitrage from '../components/AIArbitrage';
import SupportContact from '../components/SupportContact';

const Home: React.FC = () => {
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            // Simulate data fetching
            await new Promise(resolve => setTimeout(resolve, 2000));
            setLoading(false);
        };

        loadData();
    }, []);

    return (
        <div>
            {loading ? (
                <LoadingPage />
            ) : (
                <div>
                    <TradingInterface />
                    <DepositWithdraw />
                    <OptionsTrading />
                    <AIArbitrage />
                    <SupportContact />
                </div>
            )}
        </div>
    );
};

export default Home;