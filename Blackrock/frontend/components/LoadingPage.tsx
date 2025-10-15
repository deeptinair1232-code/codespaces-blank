import React from 'react';
import './LoadingPage.css'; // Assuming you have a CSS file for styling

const LoadingPage: React.FC = () => {
    return (
        <div className="loading-container">
            <div className="loading-spinner"></div>
            <h2>Loading, please wait...</h2>
        </div>
    );
};

export default LoadingPage;