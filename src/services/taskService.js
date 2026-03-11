const Task = require("../models/Task");

const listTasks = async () => {
  return Task.find().sort({ createdAt: -1 });
};

const createTask = async (payload) => {
  return Task.create(payload);
};

const updateTask = async (id, payload) => {
  return Task.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
};

const deleteTask = async (id) => {
  return Task.findByIdAndDelete(id);
};

module.exports = {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
};