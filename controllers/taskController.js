const mongoose = require('mongoose');
const Task = require('../models/taskModel');

const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];
const validStatuses = ['Pending', 'In Progress', 'Completed'];
const validPriorities = ['Low', 'Medium', 'High'];

const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) { next(error); }
};

const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (status) {
      if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status filter' });
      filter.status = status;
    }
    if (priority) {
      if (!validPriorities.includes(priority)) return res.status(400).json({ success: false, message: 'Invalid priority filter' });
      filter.priority = priority;
    }
    if (search) filter.title = { $regex: search, $options: 'i' };

    const sortOptions = {
      latest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueDate: { dueDate: 1 },
      dueDateLatest: { dueDate: -1 }
    };
    if (sort && !sortOptions[sort]) {
      return res.status(400).json({ success: false, message: 'sort must be latest, oldest, dueDate or dueDateLatest' });
    }

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortOptions[sort] || { createdAt: -1 }).skip((pageNumber - 1) * pageSize).limit(pageSize),
      Task.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: tasks.length,
      pagination: { total, page: pageNumber, limit: pageSize, pages: Math.ceil(total / pageSize) },
      data: tasks
    });
  } catch (error) { next(error); }
};

const getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
};

const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const updates = Object.keys(req.body);
    if (!updates.length) return res.status(400).json({ success: false, message: 'Provide at least one field to update' });
    const invalidFields = updates.filter(field => !allowedFields.includes(field));
    if (invalidFields.length) {
      return res.status(400).json({ success: false, message: `Unsupported field(s): ${invalidFields.join(', ')}` });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) { next(error); }
};

const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.status(200).json({ success: true, message: 'Task deleted successfully', data: task });
  } catch (error) { next(error); }
};

const getTaskStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'Pending' }),
      Task.countDocuments({ status: 'In Progress' }),
      Task.countDocuments({ status: 'Completed' })
    ]);
    res.status(200).json({
      success: true,
      data: { total, pending, inProgress, completed }
    });
  } catch (error) { next(error); }
};

const getOverdueTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ dueDate: { $lt: new Date() }, status: { $ne: 'Completed' } }).sort({ dueDate: 1 });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask, getTaskStats, getOverdueTasks };
