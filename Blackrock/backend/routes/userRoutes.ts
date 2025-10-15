import { Router } from 'express';
import { UserController } from '../controllers/userController';

const router = Router();
const userController = new UserController();

// User registration
router.post('/register', userController.register);

// User login
router.post('/login', userController.login);

// Activate user account for trading
router.post('/activate/:userId', userController.activateAccount);

// Request deposit
router.post('/deposit', userController.requestDeposit);

// Request withdrawal
router.post('/withdraw', userController.requestWithdrawal);

// Get user wallet balance
router.get('/balance/:userId', userController.getBalance);

// Get today's profit and loss
router.get('/pnl/today/:userId', userController.getTodaysPnL);

// Get total profit and loss
router.get('/pnl/total/:userId', userController.getTotalPnL);

export default router;