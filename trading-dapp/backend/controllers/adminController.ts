import { Request, Response } from 'express';
import { TradeModel } from '../models/trade';
import { UserModel } from '../models/user';

export class AdminController {
    async deposit(req: Request, res: Response) {
        const { userId, amount } = req.body;
        try {
            const user = await UserModel.findById(userId);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            user.balance += amount;
            await user.save();
            res.status(200).json({ message: 'Deposit successful', balance: user.balance });
        } catch (error) {
            res.status(500).json({ message: 'Error processing deposit', error });
        }
    }

    async withdraw(req: Request, res: Response) {
        const { userId, amount } = req.body;
        try {
            const user = await UserModel.findById(userId);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            if (user.balance < amount) {
                return res.status(400).json({ message: 'Insufficient balance' });
            }
            user.balance -= amount;
            await user.save();
            res.status(200).json({ message: 'Withdrawal successful', balance: user.balance });
        } catch (error) {
            res.status(500).json({ message: 'Error processing withdrawal', error });
        }
    }

    async viewTradeResults(req: Request, res: Response) {
        try {
            const trades = await TradeModel.find();
            res.status(200).json(trades);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching trade results', error });
        }
    }
}