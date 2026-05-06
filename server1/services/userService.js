const userModel = require("../models/userModel");

// LOGIN
const login = async (username, password) => {
  console.log("UserService: login called with username:", password);
  const user = await userModel.findByCredentials(username, password);
  console.log("UserService: user found:", user);
  if (!user) {
    throw new Error("Invalid username or password");
  }

  return user;
};

// SIGNUP
const signup = async (username, password) => {
  console.log("UserService: signup called with username:", password); 
  const existing = await userModel.findByUsername(username);

  if (existing) {
    throw new Error("User already exists");
  }

  const newUser = await userModel.createUser(username, password);
  return newUser;
};

const createUser = async (userData) => {
  const { username, password } = userData;
  const existing = await userModel.findByUsername(username);
  if (existing) throw new Error("User already exists");
  return await userModel.createUser(username, password);
};

module.exports = { login, signup, createUser };