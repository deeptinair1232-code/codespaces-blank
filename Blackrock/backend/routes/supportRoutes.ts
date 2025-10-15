import { Router } from 'express';
import SupportController from '../controllers/supportController';

const router = Router();
const supportController = new SupportController();

// Route to contact support
router.post('/contact', supportController.contactSupport);

// Route to get support tickets
router.get('/tickets', supportController.getSupportTickets);

// Route to resolve a support ticket
router.post('/resolve/:ticketId', supportController.resolveTicket);

export default router;