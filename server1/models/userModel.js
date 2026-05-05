const db = require("../db/connection");

// חיפוש לפי התחברות
const findByCredentials = (username, password) => {
  console.log("UserModel: findByCredentials called with username:", password); // הוספת לוג לבדיקת הקלט
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM users WHERE username=? AND website=?",
      [username.trim(), password.trim()],
      (err, result) => {
        if (err) return reject(err);

        console.log("QUERY RESULT:", result);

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
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, password],
      (err, result) => {
        if (err) return reject(err);

        resolve({ id: result.insertId, username });
      }
    );
  });
};

module.exports = {
  findByCredentials,
  findByUsername,
  createUser


};