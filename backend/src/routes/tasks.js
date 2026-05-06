const express = require('express');
const router = express.Router();
const {
  getTasks,
  getMyTasks,
  getTaskById,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { isAdmin } = require('../middleware/isAdmin');

router.route('/')
  .get(protect, getTasks)
  .post(protect, isAdmin, createTask);

router.route('/my')
  .get(protect, getMyTasks);

router.route('/:id/status')
  .patch(protect, updateTaskStatus);

router.route('/:id')
  .get(protect, getTaskById)
  .put(protect, isAdmin, updateTask)
  .delete(protect, isAdmin, deleteTask);

module.exports = router;
