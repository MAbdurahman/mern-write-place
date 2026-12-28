import express from 'express';
import {getDashboardSummary} from '../controllers/dashboardController.js';
import {authenticateUser, authorizeRoles} from '../middlewares/authMiddleware.js';

/************************* variables *************************/
const router = express.Router();

/*************************** routes **************************/
router.get('/admin/dashboard', authenticateUser, authorizeRoles('admin'), getDashboardSummary);

export default router;