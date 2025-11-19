const express = require("express");
const router = express.Router();

const homeController = require("../controllers/homeController");
const aboutController = require("../controllers/aboutController");
const dashboardController = require("../controllers/dashboardController");
const { requireLogin, requireTaskOwner } = require("../middleware/auth");
const Task = require("../models/Task");

// Middleware for logging
function logger(req, res, next) {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
}

router.use(logger);

router.get("/", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/dashboard");
  } else {
    return res.redirect("/login");
  }
});

// Protect task-related routes
router.use("/api/tasks", requireLogin);
router.use("/api/tasks/:id", requireLogin, requireTaskOwner);

// router.get("/", homeController.home);
router.get("/about", aboutController.about);

// API routes for tasks
router.get("/api/tasks", dashboardController.getAllTasks);
router.get("/api/tasks/:id", dashboardController.getTaskById);
router.post("/api/tasks", dashboardController.createTask);
router.put("/api/tasks/:id", dashboardController.updateTask);
router.delete("/api/tasks/:id", dashboardController.deleteTask);

// Tasks page route
router.get("/tasks", async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.session.userId });
    res.render("tasks", { tasks });
  } catch (err) {
    next(err);
  }
});

// Dashboard API routes
router.get("/dashboard", requireLogin, dashboardController.dashboard);

module.exports = router;
