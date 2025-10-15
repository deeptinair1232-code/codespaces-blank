import { Router } from 'express';
import AdminController from '../controllers/adminController';

const router = Router();
const adminController = new AdminController();

// Route to approve deposits
router.post('/approve-deposit', adminController.approveDeposit);

// Route to manage user accounts
router.post('/manage-user', adminController.manageUser);

// Route to activate user accounts for trading
router.post('/activate-user', adminController.activateUser);

// Route to handle support requests
router.post('/support-request', adminController.handleSupportRequest);

export default router;