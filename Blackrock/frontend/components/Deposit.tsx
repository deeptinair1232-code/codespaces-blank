import React, { useState } from 'react';

const Deposit = () => {
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState('USDT');
    const [message, setMessage] = useState('');

    const handleDeposit = async () => {
        if (!amount) {
            setMessage('Please enter a valid amount.');
            return;
        }

        try {
            const response = await fetch('/api/deposit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount, currency }),
            });

            const data = await response.json();
            if (data.success) {
                setMessage('Deposit request submitted successfully.');
                setAmount('');
            } else {
                setMessage(data.message || 'Failed to submit deposit request.');
            }
        } catch (error) {
            setMessage('An error occurred while submitting the deposit request.');
        }
    };

    return (
        <div className="deposit-container">
            <h2>Deposit Funds</h2>
            <div>
                <label>
                    Amount:
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Currency:
                    <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                    >
                        <option value="USDT">USDT</option>
                        <option value="BTC">BTC</option>
                        <option value="ETH">ETH</option>
                    </select>
                </label>
            </div>
            <button onClick={handleDeposit}>Submit Deposit</button>
            {message && <p>{message}</p>}
        </div>
    );
};

export default Deposit;