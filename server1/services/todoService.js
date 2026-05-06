const todoModel = require("../models/todoModel");

const getTodosByUser = async (userId, params = {}) => {
    if (!userId) throw new Error("חובה לספק מזהה משתמש (userId)");
    return await todoModel.getByUserId(userId, params);
};

const addTodo = async (todoData) => {
    if (!todoData.title) throw new Error("חובה לספק כותרת למשימה");
    return await todoModel.create({ ...todoData, completed: todoData.completed || false });
};

const updateTodo = async (id, updateData) => {
    const existing = await todoModel.getById(id);
    if (!existing) throw new Error("המשימה לא נמצאה");
    return await todoModel.update(id, updateData);
};

const removeTodo = async (id) => {
    return await todoModel.deleteById(id);
};

module.exports = { getTodosByUser, addTodo, updateTodo, removeTodo };
