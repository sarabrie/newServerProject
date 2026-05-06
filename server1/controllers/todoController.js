const todoService = require("../services/todoService");
const logger = require("../middleware/logger");

const getAllTodos = async (req, res) => {
    try {
        const { userId, _limit, _page, _sort, _order } = req.query;
        const todos = await todoService.getTodosByUser(userId, { _limit, _page, _sort, _order });
        res.json(todos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createTodo = async (req, res) => {
    try {
        const { userId, title } = req.body;
        const newTodo = await todoService.addTodo({ userId, title, completed: false });
        logger.info(`todo נוצר עבור userId=${userId}: "${title}"`);
        res.status(201).json(newTodo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTodo = await todoService.updateTodo(id, req.body);
        res.json(updatedTodo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await todoService.removeTodo(id);
        logger.info(`todo id=${id} נמחק`);
        res.json({ message: "המשימה נמחקה בהצלחה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = { getAllTodos, createTodo, updateTodo, deleteTodo };
