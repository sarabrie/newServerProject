const todoModel = require("../models/todoModel");

// שליפת משימות לפי קוד משתמש
const getTodosByUser = async (userId) => {
    if (!userId) {
        throw new Error("חובה לספק מזהה משתמש (userId)");
    }
    console.log("TodoService: Fetching todos for userId:", userId);
    return await todoModel.getByUserId(userId);
};

// הוספת משימה חדשה
const addTodo = async (todoData) => {
    if (!todoData.title) {
        throw new Error("חובה לספק כותרת למשימה");
    }
    // ברירת מחדל למשימה חדשה: לא בוצעה
    const dataToSave = { ...todoData, completed: todoData.completed || false };
    return await todoModel.create(dataToSave);
};

// עדכון משימה (למשל סימון בוצע/לא בוצע)
const updateTodo = async (id, updateData) => {
    const existing = await todoModel.getById(id);
    if (!existing) {
        throw new Error("המשימה לא נמצאה");
    }
    return await todoModel.update(id, updateData);
};

// מחיקה
const removeTodo = async (id) => {
    return await todoModel.deleteById(id);
};

module.exports = { getTodosByUser, addTodo, updateTodo, removeTodo };