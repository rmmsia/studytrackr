const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  status: { type: String, enum: ["Incomplete", "In Progress", "Completed"], default: "Incomplete" },
  due: { type: Date, required: true }
});

module.exports = mongoose.model("Task", taskSchema);
