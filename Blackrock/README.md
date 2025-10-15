# Blackrock DApp

## Overview
Blackrock is a decentralized application (DApp) designed for trading options and implementing AI-based arbitrage strategies. It provides a user-friendly interface for traders while ensuring robust backend control for trade management, deposits, withdrawals, and customer support.

## Features
- **Options Trading**: Supports trading of over 25 cryptocurrency pairs with options for long/short trades of varying durations (60s, 120s, 180s, 360s).
- **AI Arbitrage Trading**: Implements AI-driven strategies for arbitrage trading.
- **Admin Control**: Only admins can activate user accounts for trading and approve deposit requests.
- **User Dashboard**: Displays wallet balance, today's profit and loss (PnL), and total PnL.
- **Customer Support**: Users can contact support for assistance.

## Project Structure
```
Blackrock
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── app.ts
├── frontend
│   ├── components
│   ├── pages
│   └── utils
├── smart-contracts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd Blackrock
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the backend:
   - Navigate to the `backend` directory and configure your environment variables as needed.
   - Start the backend server:
     ```
     npm start
     ```

4. Set up the frontend:
   - Navigate to the `frontend` directory.
   - Start the frontend application:
     ```
     npm start
     ```

## Usage
- Users can register and log in to access the trading interface.
- Admins can manage user accounts, approve deposits, and oversee trading activities.
- The dashboard provides real-time updates on trading performance and wallet status.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.