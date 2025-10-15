import { Router } from 'express';
import AdminController from '../controllers/adminController';

const router = Router();
const adminController = new AdminController();

export function setAdminRoutes(app) {
    router.post('/deposit', adminController.deposit.bind(adminController));
    router.post('/withdraw', adminController.withdraw.bind(adminController));
    router.get('/trade-results', adminController.viewTradeResults.bind(adminController));
    
    app.use('/admin', router);
}