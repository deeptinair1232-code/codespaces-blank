import { Router } from 'express';
import TradeController from '../controllers/tradeController';

const router = Router();
const tradeController = new TradeController();

export function setTradeRoutes(app) {
    router.post('/trades', tradeController.createTrade.bind(tradeController));
    router.get('/trades/:id', tradeController.getTrade.bind(tradeController));
    router.put('/trades/:id', tradeController.updateTrade.bind(tradeController));

    app.use('/api', router);
}