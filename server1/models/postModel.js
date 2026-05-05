const db = require("../db/connection");

// --- פוסטים (Posts) ---

const getAll = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM posts", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const getByUserId = (userId) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM posts WHERE userId = ?", [userId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const create = (postData) => {
    const { userId, title, body } = postData;
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO posts (userId, title, body) VALUES (?, ?, ?)", 
        [userId, title, body], (err, result) => {
            if (err) return reject(err);
            resolve({ id: result.insertId, ...postData });
        });
    });
};

// פונקציה חדשה: עדכון פוסט ב-SQL
const update = (id, postData) => {
    return new Promise((resolve, reject) => {
        db.query("UPDATE posts SET ? WHERE id = ?", [postData, id], (err, result) => {
            if (err) return reject(err);
            resolve({ id, ...postData });
        });
    });
};

const deleteById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM posts WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

// --- תגובות (Comments) ---

const getComments = (postId) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM comments WHERE postId = ?", [postId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

// פונקציה חדשה: הוספת תגובה ב-SQL
const addComment = (commentData) => {
    const { postId, name, email, body } = commentData;
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO comments (postId, name, email, body) VALUES (?, ?, ?, ?)", 
        [postId, name, email, body], (err, result) => {
            if (err) return reject(err);
            resolve({ id: result.insertId, ...commentData });
        });
    });
};

// פונקציה חדשה: עדכון תגובה ב-SQL
const updateComment = (id, commentData) => {
    return new Promise((resolve, reject) => {
        db.query("UPDATE comments SET ? WHERE id = ?", [commentData, id], (err, result) => {
            if (err) return reject(err);
            resolve({ id, ...commentData });
        });
    });
};

// פונקציה חדשה: מחיקת תגובה ב-SQL
const deleteComment = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM comments WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = { 
    getAll, 
    getByUserId, 
    create, 
    update, 
    deleteById, 
    getComments, 
    addComment, 
    updateComment, 
    deleteComment 
};