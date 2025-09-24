const asyncHandler = require("express-async-handler");
const Project = require("../models/Project");

// Create project
const createProject = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const project = await Project.create({ name, description, user: req.user._id });
  res.status(201).json(project);
});

// Get projects of logged-in user
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(projects);
});

// Delete project
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  if (project.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await Project.deleteOne({ _id: req.params.id });
  res.json({ message: "Project removed" });
});

module.exports = { createProject, getProjects, deleteProject };
