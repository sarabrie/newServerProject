const userService = require("../services/userService");

// LOGIN
const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    console.log( password);

    const user = await userService.login(username, password);
    res.json(user);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

// SIGNUP
const signup = async (req, res) => {
  const { username, password } = req.body;

  try {
    const newUser = await userService.signup(username, password);
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const createUser = async (req, res) => {
  const { username, password } = req.body;  

  try {
    const newUser = await userService.createUser({ username, password });
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { login, signup, createUser };