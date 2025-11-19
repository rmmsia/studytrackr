const Task = require("../models/Task");

// Get all tasks for logged-in user
exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.session.userId }).sort({ due: 1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

// Get a single task by ID (for API)
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.session.userId });
    if (!task) return res.status(404).send("Task not found");
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// Create a new task
exports.createTask = async (req, res, next) => {
  try {
    const { title, status, due } = req.body;
    const task = new Task({
      title,
      status,
      due,
      user: req.session.userId // link task to logged-in user
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// Update a task
exports.updateTask = async (req, res, next) => {
  try {
    const { title, status, due } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.session.userId },
      { title, status, due },
      { new: true }
    );
    if (!task) return res.status(404).send("Task not found");
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// Delete a task
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.session.userId });
    if (!task) return res.status(404).send("Task not found");
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

exports.dashboard = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.session.userId }).sort({ due: 1 });
    res.render('dashboard', { tasks });
  } catch (err) {
    next(err);
  }
};