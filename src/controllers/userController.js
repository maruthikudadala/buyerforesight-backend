const model = require("../models/userModel");

exports.getUsers = (req, res) => {
  const { search, sort, order } = req.query;

  model.getAllUsers(search, sort, order, (err, rows) => {
    if (err) return res.status(500).json(err);

    res.json(rows);
  });
};

exports.getUser = (req, res) => {
  model.getUserById(req.params.id, (err, row) => {
    if (err) return res.status(500).json(err);

    res.json(row);
  });
};

exports.createUser = (req, res) => {
  model.createUser(req.body, (err, user) => {
    if (err) return res.status(500).json(err);

    res.json(user);
  });
};

exports.updateUser = (req, res) => {
  model.updateUser(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ updated: true });
  });
};

exports.deleteUser = (req, res) => {
  model.deleteUser(req.params.id, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ deleted: true });
  });
};