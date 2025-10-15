import { Router } from 'express';
import TradeController from '../controllers/tradeController';

const router = Router();
const tradeController = new TradeController();

// Route to execute a trade
router.post('/execute', tradeController.executeTrade);

// Route to get trade history
router.get('/history/:userId', tradeController.getTradeHistory);

// Route to get today's PnL for a user
router.get('/pnl/today/:userId', tradeController.getTodaysPnL);

// Route to get total PnL for a user
router.get('/pnl/total/:userId', tradeController.getTotalPnL);

// Route to activate trading for a user (admin only)
router.post('/activate/:userId', tradeController.activateTrading);

// Route to request a deposit (admin approval required)
router.post('/deposit/request', tradeController.requestDeposit);

// Route to withdraw funds (admin approval required)
router.post('/withdraw/request', tradeController.requestWithdrawal);

export default router;