import express from 'express';
import {
  connectIntegration,
  getIntegrations,
  getIntegration,
  disconnectIntegration,
  toggleIntegration,
  testIntegration,
} from '../controllers/integrationController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, connectIntegration);
router.get('/', authenticate, getIntegrations);
router.get('/:provider', authenticate, getIntegration);
router.delete('/:provider', authenticate, disconnectIntegration);
router.patch('/:provider/toggle', authenticate, toggleIntegration);
router.post('/:provider/test', authenticate, testIntegration);

export default router;
