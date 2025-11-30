const db = require('./db');

const User = {
  create: (user, callback) => {
    const sql = 'INSERT INTO users (email, username, password_hash) VALUES (?, ?, ?)';
    db.query(sql, [user.email, user.username, user.password_hash], callback);
  },

  findByEmail: (email, callback) => {
    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], (err, results) => {
      if (err) return callback(err);
      callback(null, results[0]);
    });
  },
};

module.exports = User;
