const todoService = require("../services/todoService");

// קבלת כל המשימות (תומך בסינון לפי userId מה-Query)
const getAllTodos = async (req, res) => {
    try {
        console.log( req.query); // הוספת לוג לבדיקת ה-Query  
        const { userId } = req.query; // מחלץ את ה-ID מה-URL (למשל ?userId=1)
        const todos = await todoService.getTodosByUser(userId);
        res.json(todos);
    } catch (err) {
        res.status(500).json({ message: "שגיאה בשליפת המשימות: " + err.message });
    }
};

// יצירת משימה חדשה
const createTodo = async (req, res) => {
    try {
        console.log("Received body for new todo:", req.body); // לוג לבדיקה
        const { userId, title } = req.body;
        const newTodo = await todoService.addTodo({ userId, title, completed: false });
        res.status(201).json(newTodo);
    } catch (err) {
        res.status(400).json({ message: "שגיאה ביצירת המשימה: " + err.message });
    }
};

// עדכון משימה (למשל סימון בוצע/לא בוצע)
const updateTodo = async (req, res) => {
    try {
        const { id } = req.params; // מקבל את ה-ID מהנתיב /todos/:id
        const updatedTodo = await todoService.updateTodo(id, req.body);
        res.json(updatedTodo);
    } catch (err) {
        res.status(400).json({ message: "שגיאה בעדכון המשימה: " + err.message });
    }
};

// מחיקת משימה
const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await todoService.removeTodo(id);
        res.json({ message: "המשימה נמחקה בהצלחה" });
    } catch (err) {
        res.status(400).json({ message: "שגיאה במחיקה: " + err.message });
    }
};

module.exports = { getAllTodos, createTodo, updateTodo, deleteTodo };