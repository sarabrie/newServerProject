const db = require("../db/connection"); // משתמש ב-Pool שיצרנו קודם

// שליפת משימות לפי מזהה משתמש
const getByUserId = (userId) => {
    console.log("TodoModel: Fetching todos for userId:", userId); // הוספת לוג לבדיקת ה-UserId
    return new Promise((resolve, reject) => {
        const query = "SELECT * FROM todos WHERE userId = ? ORDER BY id DESC";
        db.query(query, [String(userId)], (err, results) => {
            if (err) return reject(err);
            console.log("DB Results:", results); // הוספת לוג לבדיקת התוצאות מהדאטה-בייס
            resolve(results);
        });
    });
};

// שליפת משימה בודדת לפי ID
const getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM todos WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result[0]);
        });
    });
};

// יצירת משימה חדשה
const create = (todoData) => {
    const { userId, title, completed } = todoData;
    return new Promise((resolve, reject) => {
        const query = "INSERT INTO todos (userId, title, completed) VALUES (?, ?, ?)";
        db.query(query, [userId, title, completed], (err, result) => {
            if (err) return reject(err);
            resolve({ id: result.insertId, ...todoData });
        });
    });
};

// עדכון משימה (כולל שינוי סטטוס ה-Checkbox)
const update = (id, updateData) => {
    return new Promise((resolve, reject) => {
        console.log("🔥 THIS IS THE ACTIVE MODEL FILE");
        // בנייה דינמית של השאילתה לפי מה שנשלח (title או completed)
        db.query("UPDATE todos SET ? WHERE id = ?", [updateData, id], (err, result) => {
            if (err) return reject(err);
            resolve({ id, ...updateData });
        });
    });
};

// מחיקת משימה מהדאטה-בייס
const deleteById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM todos WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = { getByUserId, getById, create, update, deleteById };