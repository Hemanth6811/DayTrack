import express from 'express';
import {
  getAllRoutines,
  getRoutineById,
  createRoutine,
  updateRoutine,
  deleteRoutine,
  getDailyAnalytics,
  resetDailyProgress
} from '../controllers/routineController.js';

const router = express.Router();

// Analytics routes
router.get('/analytics', getDailyAnalytics);
router.post('/reset-daily', resetDailyProgress);

// CRUD routes
router.get('/', getAllRoutines);
router.post('/', createRoutine);
router.get('/:id', getRoutineById);
router.put('/:id', updateRoutine);
router.delete('/:id', deleteRoutine);

export default router;
