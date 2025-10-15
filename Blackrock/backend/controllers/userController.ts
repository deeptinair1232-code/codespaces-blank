import { Request, Response } from 'express';
import { User } from '../models/user';
import { Deposit } from '../models/deposit';

export class UserController {
    async register(req: Request, res: Response) {
        const { username, password } = req.body;
        // Logic for user registration
        const newUser = new User({ username, password });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    }

    async login(req: Request, res: Response) {
        const { username, password } = req.body;
        // Logic for user login
        const user = await User.findOne({ username });
        if (user && user.password === password) {
            res.status(200).json({ message: 'Login successful', user });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    }

    async activateAccount(req: Request, res: Response) {
        const { userId } = req.body;
        // Logic for activating user account for trading
        const user = await User.findById(userId);
        if (user) {
            user.isActive = true;
            await user.save();
            res.status(200).json({ message: 'Account activated for trading' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    }

    async requestDeposit(req: Request, res: Response) {
        const { userId, amount, currency } = req.body;
        // Logic for requesting a deposit
        const depositRequest = new Deposit({ userId, amount, currency, status: 'pending' });
        await depositRequest.save();
        res.status(201).json({ message: 'Deposit request submitted', depositRequest });
    }
}