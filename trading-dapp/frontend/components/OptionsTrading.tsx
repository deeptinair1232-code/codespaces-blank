import React, { useState, useEffect } from 'react';

const OptionsTrading = () => {
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await fetch('/api/options'); // Adjust the API endpoint as needed
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setOptions(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOptions();
    }, []);

    if (loading) {
        return <div>Loading options...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Options Trading</h2>
            <ul>
                {options.map(option => (
                    <li key={option.id}>
                        {option.optionType} - Trade ID: {option.tradeId}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default OptionsTrading;