import { Router } from 'express';
import ArbitrageController from '../controllers/arbitrageController';

const router = Router();
const arbitrageController = new ArbitrageController();

export function setArbitrageRoutes(app) {
    router.post('/start', arbitrageController.startArbitrage.bind(arbitrageController));
    router.post('/stop', arbitrageController.stopArbitrage.bind(arbitrageController));
    
    app.use('/api/arbitrage', router);
}