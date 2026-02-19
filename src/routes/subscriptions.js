import express from 'express';
import {
  getSubscription,
  createSubscription,
  upgradePlan,
  cancelSubscription,
  checkPlanLimits,
} from '../controllers/subscriptionController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getSubscription);
router.post('/', authenticate, createSubscription);
router.patch('/upgrade', authenticate, upgradePlan);
router.delete('/cancel', authenticate, cancelSubscription);
router.get('/limits/check', authenticate, checkPlanLimits);

export default router;
