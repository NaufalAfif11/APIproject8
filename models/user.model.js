// models/user.model.js
const db = require('../db.config.js'); // Mengarah KELUAR dari folder models

// Model User (berisi query dasar CRUD)
const User = {
    // READ ALL
    getAll: callback => {
        db.query('SELECT * FROM users', callback);
    },

    // READ BY ID
    getById: (id, callback) => {
        // Query: SELECT * FROM users WHERE id = ?
        db.query('SELECT * FROM users WHERE id = ?', [id], callback);
    },

    // CREATE (Data Baru)
    create: (data, callback) => {
        // Query: INSERT INTO users (name, email, password) VALUES (?, ?, ?)
        db.query('INSERT INTO users SET ?', data, callback);
    },

    // UPDATE
    update: (id, data, callback) => {
        // Query: UPDATE users SET name=?, email=? WHERE id=?
        db.query(
            'UPDATE users SET ? WHERE id = ?',
            [data, id], // data dulu, baru id
            callback
        );
    },

    // DELETE
    delete: (id, callback) => {
        // Query: DELETE FROM users WHERE id = ?
        db.query('DELETE FROM users WHERE id = ?', [id], callback);
    }
};

module.exports = User;