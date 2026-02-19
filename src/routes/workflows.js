import express from 'express';
import {
  createWorkflow,
  getWorkflows,
  getWorkflow,
  updateWorkflow,
  deleteWorkflow,
  executeWorkflow,
} from '../controllers/workflowController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createWorkflow);
router.get('/', authenticate, getWorkflows);
router.get('/:id', authenticate, getWorkflow);
router.patch('/:id', authenticate, updateWorkflow);
router.delete('/:id', authenticate, deleteWorkflow);
router.post('/:id/execute', authenticate, executeWorkflow);

export default router;
