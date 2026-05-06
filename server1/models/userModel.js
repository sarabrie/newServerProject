const db = require("../db/connection");

// חיפוש לפי התחברות
const findByCredentials = (username, password) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT users.* FROM users JOIN passwords ON users.id = passwords.user_id WHERE users.username=? AND passwords.password_hash=? AND users.blocked=0",
      [username.trim(), password.trim()],
      (err, result) => {
        if (err) return reject(err);
        resolve(result.length ? result[0] : null);
      }
    );
  });
};

// בדיקה אם קיים
const findByUsername = (username) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM users WHERE username=?",
      [username],
      (err, result) => {
        if (err) return false;
        resolve(result[0]);
      }
    );
  });
};

// יצירת משתמש
const createUser = (username, password) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO users (username) VALUES (?)",
      [username],
      (err, result) => {
        if (err) return reject(err);
        const userId = result.insertId;
        db.query(
          "INSERT INTO passwords (user_id, password_hash) VALUES (?, ?)",
          [userId, password],
          (err2) => {
            if (err2) return reject(err2);
            resolve({ id: userId, username });
          }
        );
      }
    );
  });
};

const getAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT id, username, email, blocked FROM users", (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

const changePassword = (userId, newPassword) => {
  return new Promise((resolve, reject) => {
    db.query("UPDATE passwords SET password_hash = ? WHERE user_id = ?", [newPassword, userId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

const blockUser = (userId, blocked) => {
  return new Promise((resolve, reject) => {
    db.query("UPDATE users SET blocked = ? WHERE id = ?", [blocked, userId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

module.exports = {
  findByCredentials,
  findByUsername,
  createUser,
  getAll,
  changePassword,
  blockUser
};