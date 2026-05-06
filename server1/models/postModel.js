const db = require("../db/connection");

const buildQuery = (base, params = {}) => {
    const { _limit, _page, _sort = "id", _order = "ASC" } = params;
    const limit = parseInt(_limit) || null;
    const offset = _page && limit ? (parseInt(_page) - 1) * limit : 0;
    let query = `${base} ORDER BY ${_sort} ${_order}`;
    const extra = [];
    if (limit) { query += " LIMIT ? OFFSET ?"; extra.push(limit, offset); }
    return { query, extra };
};

const getAll = (params = {}) => {
    const { query, extra } = buildQuery("SELECT * FROM posts", params);
    return new Promise((resolve, reject) => {
        db.query(query, extra, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const getByUserId = (userId, params = {}) => {
    const { query, extra } = buildQuery("SELECT * FROM posts WHERE userId = ?", params);
    return new Promise((resolve, reject) => {
        db.query(query, [userId, ...extra], (err, results) => {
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
    return new Promise((resolve, reject) => {
        db.query("UPDATE posts SET ? WHERE id = ? AND userId = ?", [postData, id, userId], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error("Post not found or not allowed"));
            db.query("SELECT * FROM posts WHERE id = ?", [id], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]);
            });
        });
    });
};

const deleteById = (id, userId) => {
    return new Promise((resolve, reject) => {
        db.query("UPDATE comments SET postId = NULL WHERE postId = ?", [id], (err) => {
            if (err) return reject(err);
            db.query("DELETE FROM posts WHERE id = ? AND userId = ?", [id, userId], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    });
};

const getComments = (postId) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM comments WHERE postId = ?", [postId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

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
        db.query("DELETE FROM comments WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = { getAll, getByUserId, create, update, deleteById, getComments, addComment, updateComment, deleteComment };
