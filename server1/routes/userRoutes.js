const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

// התחברות
router.post("/login", userController.login);

// הרשמה
router.post("/signup", userController.signup);

module.exports = router;