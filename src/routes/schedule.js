import express from 'express';
import {
  createSchedule,
  getSchedules,
  getSchedule,
  updateSchedule,
  deleteSchedule,
  toggleSchedule,
  getExecutionHistory,
} from '../controllers/scheduleController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createSchedule);
router.get('/', authenticate, getSchedules);
router.get('/:id', authenticate, getSchedule);
router.patch('/:id', authenticate, updateSchedule);
router.delete('/:id', authenticate, deleteSchedule);
router.patch('/:id/toggle', authenticate, toggleSchedule);
router.get('/:scheduleId/history', authenticate, getExecutionHistory);

export default router;
