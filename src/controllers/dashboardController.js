let tasks = [
  { id: "1", title: "Read Chapter 5", status: "Incomplete" },
  { id: "2", title: "Complete Lab 1", status: "In Progress" },
  { id: "3", title: "Revise Lecture Notes", status: "Completed" }
];

exports.dashboard = (req, res) => {
  res.render("dashboard", { tasks });
};

exports.getAllTasks = (req, res) => {
  res.json(tasks); // return JSON
};

exports.getTaskById = (req, res, next) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return next(new Error("Task not found")); // pass to global error handler
  res.json(task);
};
