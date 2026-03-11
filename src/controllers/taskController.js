const taskService = require("../services/taskService");

const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.listTasks();
    res.json({ items: tasks });
  } catch (e) {
    res.status(500).json({ message: "Error listando tareas" });
  }
};

const postTask = async (req, res) => {
  try {
    const { title, status, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title es requerido" });
    }

    const task = await taskService.createTask({
      title,
      status,
      priority,
      dueDate,
    });

    res.status(201).json({ message: "Tarea creada", item: task });
  } catch (e) {
    res.status(500).json({ message: "Error creando tarea" });
  }
};

const putTask = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await taskService.updateTask(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea actualizada", item: updated });
  } catch (e) {
    res.status(500).json({ message: "Error actualizando tarea" });
  }
};

const removeTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await taskService.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea eliminada" });
  } catch (e) {
    res.status(500).json({ message: "Error eliminando tarea" });
  }
};

module.exports = {
  getTasks,
  postTask,
  putTask,
  removeTask,
};