import { Request, Response } from 'express';
import User from '../models/user';
import Deposit from '../models/deposit';

class AdminController {
    async activateUser(req: Request, res: Response) {
        const { userId } = req.body;
        try {
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            user.isActive = true;
            await user.save();
            return res.status(200).json({ message: 'User activated successfully' });
        } catch (error) {
            return res.status(500).json({ message: 'Error activating user', error });
        }
    }

    async approveDeposit(req: Request, res: Response) {
        const { depositId } = req.body;
        try {
            const deposit = await Deposit.findById(depositId);
            if (!deposit) {
                return res.status(404).json({ message: 'Deposit not found' });
            }
            deposit.isApproved = true;
            await deposit.save();
            return res.status(200).json({ message: 'Deposit approved successfully' });
        } catch (error) {
            return res.status(500).json({ message: 'Error approving deposit', error });
        }
    }

    async getAdminDashboard(req: Request, res: Response) {
        try {
            const users = await User.find();
            const deposits = await Deposit.find({ isApproved: false });
            return res.status(200).json({ users, deposits });
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching admin dashboard', error });
        }
    }
}

export default new AdminController();