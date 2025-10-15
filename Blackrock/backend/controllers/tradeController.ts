import { Request, Response } from 'express';
import Trade from '../models/trade';
import User from '../models/user';
import PnL from '../models/pnl';

class TradeController {
    async executeTrade(req: Request, res: Response) {
        const { userId, tradeParams } = req.body;

        try {
            const user = await User.findById(userId);
            if (!user || !user.isActive) {
                return res.status(403).json({ message: 'User account is not active for trading.' });
            }

            const trade = new Trade(tradeParams);
            await trade.save();

            // Logic for executing the trade and calculating win/loss
            const result = await this.calculateTradeResult(trade);
            await this.updateUserPnL(userId, result);

            res.status(200).json({ message: 'Trade executed successfully', result });
        } catch (error) {
            res.status(500).json({ message: 'Error executing trade', error });
        }
    }

    async calculateTradeResult(trade: any) {
        // Implement the logic to calculate the result of the trade
        // This is a placeholder for actual trading logic
        return trade.result; // Replace with actual calculation
    }

    async updateUserPnL(userId: string, result: any) {
        const pnl = await PnL.findOne({ userId });
        if (pnl) {
            pnl.totalPnL += result.profitLoss;
            pnl.todayPnL += result.profitLoss; // Assuming result contains profitLoss
            await pnl.save();
        } else {
            const newPnL = new PnL({ userId, totalPnL: result.profitLoss, todayPnL: result.profitLoss });
            await newPnL.save();
        }
    }
}

export default new TradeController();