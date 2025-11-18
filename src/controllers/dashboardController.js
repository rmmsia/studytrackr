const Task = require("../models/Task");

let tasks = [
  { id: "1", title: "Read Chapter 5", status: "Incomplete" },
  { id: "2", title: "Complete Lab 1", status: "In Progress" },
  { id: "3", title: "Revise Lecture Notes", status: "Completed" }
];

exports.dashboard = (req, res) => {
  res.render("dashboard", { tasks });
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return next(new Error("Task not found"));
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const newTask = new Task(req.body);
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTask) return next(new Error("Task not found"));
    res.json(updatedTask);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) return next(new Error("Task not found"));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
