const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");
const { verifyToken } = require("../middleware/auth");

router.get("/", todoController.getAllTodos);
router.post("/", verifyToken, todoController.createTodo);
router.put("/:id", verifyToken, todoController.updateTodo);
router.delete("/:id", verifyToken, todoController.deleteTodo);

module.exports = router;