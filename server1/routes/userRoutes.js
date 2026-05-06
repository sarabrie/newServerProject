const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth");
const userController = require("../controllers/userController");

// התחברות
router.post("/login", userController.login);

// הרשמה
router.post("/signup", userController.signup);
router.post("/createUser", userController.createUser);

// ניהול משתמשים
router.get("/", verifyToken, userController.getAllUsers);
router.put("/:id/password", verifyToken, userController.changePassword);
router.put("/:id/block", verifyToken, userController.blockUser);

module.exports = router;