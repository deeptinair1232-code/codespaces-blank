import React from 'react';
import DepositWithdraw from '../components/DepositWithdraw';
import OptionsTrading from '../components/OptionsTrading';
import AIArbitrage from '../components/AIArbitrage';
import SupportContact from '../components/SupportContact';

const Admin: React.FC = () => {
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <section>
                <h2>Deposit/Withdraw Control</h2>
                <DepositWithdraw />
            </section>
            <section>
                <h2>Options Trading Management</h2>
                <OptionsTrading />
            </section>
            <section>
                <h2>AI Arbitrage Trading Control</h2>
                <AIArbitrage />
            </section>
            <section>
                <h2>Customer Support</h2>
                <SupportContact />
            </section>
        </div>
    );
};

export default Admin;