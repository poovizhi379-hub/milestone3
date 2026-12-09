const express = require('express');
const {
  createTask, getTasks, getTaskById, updateTask, deleteTask, getTaskStats, getOverdueTasks
} = require('../controllers/taskController');

const router = express.Router();

// Keep named routes above /:id so they are not treated as task IDs.
router.get('/stats', getTaskStats);
router.get('/overdue', getOverdueTasks);
router.route('/')
  .post(createTask)
  .get(getTasks);

router.route('/:id')
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;
