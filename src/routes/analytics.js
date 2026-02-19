import express from 'express';
import { getAnalytics, getStats, getTopWorkflows } from '../controllers/analyticsController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAnalytics);
router.get('/stats/overview', authenticate, getStats);
router.get('/workflows/top', authenticate, getTopWorkflows);

export default router;
