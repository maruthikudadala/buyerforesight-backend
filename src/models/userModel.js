const db = require("../db/database");

exports.getAllUsers = (search, sort, order, callback) => {
  let query = "SELECT * FROM users";

  if (search) {
    query += ` WHERE name LIKE '%${search}%'`;
  }

  if (sort) {
    query += ` ORDER BY ${sort} ${order || "ASC"}`;
  }

  db.all(query, [], callback);
};

exports.getUserById = (id, callback) => {
  db.get("SELECT * FROM users WHERE id=?", [id], callback);
};

exports.createUser = (user, callback) => {
  db.run(
    "INSERT INTO users(name,email,age) VALUES(?,?,?)",
    [user.name, user.email, user.age],
    function (err) {
      if (err) return callback(err);

      db.get(
        "SELECT * FROM users WHERE id=?",
        [this.lastID],
        callback
      );
    }
  );
};

exports.updateUser = (id, user, callback) => {
  db.run(
    "UPDATE users SET name=?, email=?, age=? WHERE id=?",
    [user.name, user.email, user.age, id],
    callback
  );
};

exports.deleteUser = (id, callback) => {
  db.run("DELETE FROM users WHERE id=?", [id], callback);
};