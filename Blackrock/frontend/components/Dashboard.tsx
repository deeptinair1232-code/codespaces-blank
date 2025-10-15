import React from 'react';

const Dashboard: React.FC = () => {
    const [walletBalance, setWalletBalance] = React.useState<number>(0);
    const [todayPnL, setTodayPnL] = React.useState<number>(0);
    const [totalPnL, setTotalPnL] = React.useState<number>(0);

    // Fetch wallet balance and PnL data from the backend
    React.useEffect(() => {
        const fetchData = async () => {
            // Replace with actual API calls
            const balance = await fetch('/api/wallet/balance').then(res => res.json());
            const todayProfitLoss = await fetch('/api/pnl/today').then(res => res.json());
            const totalProfitLoss = await fetch('/api/pnl/total').then(res => res.json());

            setWalletBalance(balance);
            setTodayPnL(todayProfitLoss);
            setTotalPnL(totalProfitLoss);
        };

        fetchData();
    }, []);

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="dashboard-stats">
                <div>
                    <h2>Wallet Balance</h2>
                    <p>{walletBalance} USDT</p>
                </div>
                <div>
                    <h2>Today's PnL</h2>
                    <p>{todayPnL} USDT</p>
                </div>
                <div>
                    <h2>Total PnL</h2>
                    <p>{totalPnL} USDT</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;