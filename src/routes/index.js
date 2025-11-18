const express = require("express");
const router = express.Router();

const homeController = require("../controllers/homeController");
const aboutController = require("../controllers/aboutController");
const dashboardController = require("../controllers/dashboardController");

// Middleware for logging
function logger(req, res, next) {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
}

router.use(logger);

router.get("/", homeController.home);
router.get("/about", aboutController.about);

router.get("/tasks", (req, res) => {
  res.render("tasks");
});

// API routes for tasks
router.get("/api/tasks", dashboardController.getAllTasks);
router.get("/api/tasks/:id", dashboardController.getTaskById);
router.post("/api/tasks", dashboardController.createTask);
router.put("/api/tasks/:id", dashboardController.updateTask);
router.delete("/api/tasks/:id", dashboardController.deleteTask);

// Tasks page route
router.get("/tasks", async (req, res, next) => {
  try {
    const tasks = await require("../models/Task").find();
    res.render("tasks", { tasks });
  } catch (err) {
    next(err);
  }
});

// Dashboard API routes
router.get("/dashboard", dashboardController.dashboard);

module.exports = router;
