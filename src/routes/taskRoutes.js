const express = require("express");
const {
  getTasks,
  postTask,
  putTask,
  removeTask,
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);
router.post("/", postTask);
router.put("/:id", putTask);
router.delete("/:id", removeTask);

module.exports = router;