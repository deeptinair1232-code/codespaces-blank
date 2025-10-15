import React, { useState } from 'react';

const DepositWithdraw = () => {
    const [amount, setAmount] = useState('');
    const [transactionType, setTransactionType] = useState('deposit');
    const [message, setMessage] = useState('');

    const handleAmountChange = (e) => {
        setAmount(e.target.value);
    };

    const handleTransactionTypeChange = (e) => {
        setTransactionType(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`/api/admin/${transactionType}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount }),
            });

            const data = await response.json();
            if (response.ok) {
                setMessage(`Successfully ${transactionType}ed $${amount}`);
            } else {
                setMessage(data.error || 'An error occurred');
            }
        } catch (error) {
            setMessage('An error occurred while processing your request');
        }
    };

    return (
        <div className="deposit-withdraw">
            <h2>{transactionType === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'}</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="Enter amount"
                    required
                />
                <select value={transactionType} onChange={handleTransactionTypeChange}>
                    <option value="deposit">Deposit</option>
                    <option value="withdraw">Withdraw</option>
                </select>
                <button type="submit">{transactionType === 'deposit' ? 'Deposit' : 'Withdraw'}</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default DepositWithdraw;