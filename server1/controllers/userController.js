const userService = require("../services/userService");
const userModel = require("../models/userModel");
const { generateToken } = require("../middleware/auth");
const logger = require("../middleware/logger");

const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await userService.login(username, password);
    const token = generateToken(user);
    logger.info(`התחברות מוצלחת: ${username}`);
    res.json({ ...user, token });
  } catch (err) {
    logger.warn(`ניסיון התחברות כושל: ${username} — ${err.message}`);
    res.status(401).json({ message: err.message });
  }
};

const signup = async (req, res) => {
  const { username, password } = req.body;
  try {
    const newUser = await userService.signup(username, password);
    const token = generateToken(newUser);
    logger.info(`הרשמה מוצלחת: ${username}`);
    res.json({ ...newUser, token });
  } catch (err) {
    logger.warn(`ניסיון הרשמה כושל: ${username} — ${err.message}`);
    res.status(400).json({ message: err.message });
  }
};

const createUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    const newUser = await userService.createUser({ username, password });
    logger.info(`משתמש נוצר: ${username}`);
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.getAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const changePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;
    if (!newPassword) return res.status(400).json({ message: "סיסמה חדשה חסרה" });
    await userModel.changePassword(id, newPassword);
    logger.info(`שינוי סיסמה למשתמש id=${id}`);
    res.json({ message: "הסיסמה עודכנה בהצלחה" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const blockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { blocked } = req.body;
    await userModel.blockUser(id, blocked);
    logger.info(`משתמש id=${id} ${blocked ? "נחסם" : "שוחרר"}`);
    res.json({ message: blocked ? "המשתמש נחסם" : "המשתמש שוחרר" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { login, signup, createUser, getAllUsers, changePassword, blockUser };
