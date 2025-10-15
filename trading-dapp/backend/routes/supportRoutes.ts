import { Router } from 'express';
import SupportController from '../controllers/supportController';

const router = Router();
const supportController = new SupportController();

router.post('/contact', supportController.contactAdmin);

export const setSupportRoutes = (app) => {
    app.use('/api/support', router);
};