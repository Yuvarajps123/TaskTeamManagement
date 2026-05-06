const Task = require('../models/Task');

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assigneeId', 'name email').populate('projectId', 'name');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assigneeId: req.user._id }).populate('assigneeId', 'name email').populate('projectId', 'name');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assigneeId', 'name email').populate('projectId', 'name');
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createTask = async (req, res) => {
  const { title, description, projectId, assigneeId, priority, status, dueDate } = req.body;
  try {
    let actualAssigneeId = null;
    if (assigneeId) {
      // Find the user by rollNo
      const user = await require('../models/User').findOne({ rollNo: parseInt(assigneeId, 10) });
      if (user) {
        actualAssigneeId = user._id;
      }
    }

    const task = new Task({
      title,
      description,
      projectId,
      assigneeId: actualAssigneeId,
      priority,
      status,
      dueDate
    });
    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    task.status = req.body.status || task.status;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const updatableFields = ['title', 'description', 'projectId', 'priority', 'status', 'dueDate'];
    updatableFields.forEach(field => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    if (req.body.assigneeId !== undefined) {
      if (req.body.assigneeId === null || req.body.assigneeId === '') {
        task.assigneeId = null;
      } else {
        const user = await require('../models/User').findOne({ rollNo: parseInt(req.body.assigneeId, 10) });
        if (user) {
          task.assigneeId = user._id;
        }
      }
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getTasks,
  getMyTasks,
  getTaskById,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
};
