import express from 'express';
import { getDashboardSummary } from '../controllers/reportController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/summary', protect, admin, getDashboardSummary);

export default router;
