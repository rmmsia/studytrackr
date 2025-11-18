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

// Dashboard API routes
router.get("/dashboard", dashboardController.dashboard);
router.get("/api/tasks", dashboardController.getAllTasks);
router.get("/api/tasks/:id", dashboardController.getTaskById);

module.exports = router;
