const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");

// קבלת משימות - מאפשר סינון לפי userId (למשל: /todos?userId=1)
router.get("/", (req, res, next) => {
    console.log("Inside todoRoutes - checking for / path");
    next();
}, todoController.getAllTodos);
// הוספת משימה חדשה למשתמש
router.post("/", todoController.createTodo);

// עדכון משימה (שינוי תוכן או סימון Checkbox כבוצע)
router.put("/:id", todoController.updateTodo);

// מחיקת משימה
router.delete("/:id", todoController.deleteTodo);

module.exports = router;