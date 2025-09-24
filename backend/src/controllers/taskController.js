const asyncHandler = require("express-async-handler");
const Task = require("../models/Task");

// Create task
const createTask = asyncHandler(async (req, res) => {
  const { title, status, priority, deadline, project } = req.body;
  const task = await Task.create({
    title,
    status,
    priority,
    deadline,
    project,
    user: req.user._id,
  });
  res.status(201).json(task);
});

// Get tasks by project
const getTasksByProject = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const tasks = await Task.find({ project: projectId, user: req.user._id }).sort({ createdAt: -1 });
  res.json(tasks);
});

// Update task
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }
  if (task.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedTask);
});

// Delete task
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }
  if (task.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await Task.deleteOne({ _id: req.params.id });
  res.json({ message: "Task removed" });
});

module.exports = { createTask, getTasksByProject, updateTask, deleteTask };
