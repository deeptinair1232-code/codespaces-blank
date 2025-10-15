import React, { useState } from 'react';

const Withdraw = () => {
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleWithdraw = async () => {
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Call the backend API to process the withdrawal
            const response = await fetch('/api/withdraw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('Withdrawal request submitted successfully.');
                setAmount('');
            } else {
                setError(data.message || 'An error occurred. Please try again.');
            }
        } catch (err) {
            setError('Network error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="withdraw-container">
            <h2>Withdraw Funds</h2>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount to withdraw"
                disabled={loading}
            />
            <button onClick={handleWithdraw} disabled={loading || !amount}>
                {loading ? 'Processing...' : 'Withdraw'}
            </button>
            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}
        </div>
    );
};

export default Withdraw;