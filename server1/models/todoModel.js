const db = require("../db/connection");

const getByUserId = (userId, params = {}) => {
    const { _limit, _page, _sort = "id", _order = "ASC" } = params;
    const limit = parseInt(_limit) || null;
    const offset = _page && limit ? (parseInt(_page) - 1) * limit : 0;
    let query = `SELECT * FROM todos WHERE userId = ? ORDER BY ${_sort} ${_order}`;
    const values = [String(userId)];
    if (limit) { query += " LIMIT ? OFFSET ?"; values.push(limit, offset); }
    return new Promise((resolve, reject) => {
        db.query(query, values, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM todos WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result[0]);
        });
    });
};

const create = (todoData) => {
    const { userId, title, completed } = todoData;
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO todos (userId, title, completed) VALUES (?, ?, ?)",
            [userId, title, completed], (err, result) => {
                if (err) return reject(err);
                resolve({ id: result.insertId, ...todoData });
            });
    });
};

const update = (id, updateData) => {
    return new Promise((resolve, reject) => {
        db.query("UPDATE todos SET ? WHERE id = ?", [updateData, id], (err) => {
            if (err) return reject(err);
            resolve({ id, ...updateData });
        });
    });
};

const deleteById = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM todos WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = { getByUserId, getById, create, update, deleteById };
