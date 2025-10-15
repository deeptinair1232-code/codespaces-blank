import React, { useState } from 'react';

const Support: React.FC = () => {
    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the message to the backend support endpoint
        // For demonstration, we'll just simulate a response
        setResponse('Thank you for your message! Our support team will get back to you shortly.');
        setMessage('');
    };

    return (
        <div className="support-container">
            <h2>Contact Support</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    required
                />
                <button type="submit">Send Message</button>
            </form>
            {response && <p className="response-message">{response}</p>}
        </div>
    );
};

export default Support;