const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/tasks", authMiddleware.isAuthenticated, todoController.getTasks);
router.post(
  "/tasks",
  authMiddleware.isAuthenticated,
  todoController.createTask
);
router.delete(
  "/tasks/:id",
  authMiddleware.isAuthenticated,
  todoController.deleteTask
);
router.delete(
  "/tasks",
  authMiddleware.isAuthenticated,
  todoController.deleteAllTasks
);

module.exports = router;
