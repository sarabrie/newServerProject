console.log("🔥🔥🔥 THIS FILE IS RUNNING");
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

const update = (id, userId, postData) => {
    console.log("🔥 MODEL UPDATE RUNNING");
    return new Promise((resolve, reject) => {

        db.query(
            "UPDATE posts SET ? WHERE id = ? AND userId = ?",
            [postData, id, userId],
            (err, result) => {
                if (err) return reject(err);

                if (result.affectedRows === 0) {
                    return reject(new Error("Post not found or not allowed"));
                }

                db.query(
                    "SELECT * FROM posts WHERE id = ?",
                    [id],
                    (err2, rows) => {
                        if (err2) return reject(err2);

                        resolve(rows[0]); // 👈 זה מה שצריך
                    }
                );
            }
        );
    });
};
const deleteById = (id, userId) => {
    return new Promise((resolve, reject) => {
        // שלב א': ניתוק התגובות מהפוסט (הפיכת postId ל-null)
        db.query("UPDATE comments SET postId = NULL WHERE postId = ?", [id], (err, result) => {
            if (err) return reject(err);

            // שלב ב': עכשיו אפשר למחוק את הפוסט בבטחה
            const sql = "DELETE FROM posts WHERE id = ? AND userId = ?";
            db.query(sql, [id, userId], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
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

const addComment = (commentData) => {
    // הוצאנו את userId מהרשימה כי הוא לא קיים בטבלת comments ב-DB
    const { postId, name, email, body } = commentData;

    return new Promise((resolve, reject) => {
        const query = "INSERT INTO comments (postId, name, email, body) VALUES (?, ?, ?, ?)";
        const values = [postId, name, email, body];

        db.query(query, values, (err, result) => {
            if (err) {
                console.error("MySQL Error:", err); // הדפסת השגיאה המדויקת לטרמינל של השרת
                return reject(err);
            }
            resolve({ id: result.insertId, ...commentData });
        });
    });
};

const updateComment = (id, userId, commentData) => {
    return new Promise((resolve, reject) => {
        db.query("UPDATE comments SET ? WHERE id = ? AND userId = ?", [commentData, id, userId], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const deleteComment = (id) => {
    return new Promise((resolve, reject) => {
        //db.query("DELETE FROM comments WHERE id = ? AND userId = ?", [id, userId], (err, result) => {
        db.query(
            "DELETE FROM comments WHERE id = ?",
            [id],
            (err, result) => {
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