import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  parseVoiceInput
} from '../controllers/taskController.js';

const router = express.Router();

router.get('/tasks', getTasks);
router.post('/tasks', createTask);
router.put('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);
router.post('/tasks/parse-voice', parseVoiceInput);

export default router;