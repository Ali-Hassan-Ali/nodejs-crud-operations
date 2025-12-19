const User = require('../models/User');

/* CREATE */
exports.store = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

/* READ ALL */
exports.index = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

/* READ ONE */
exports.show = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
};

/* UPDATE */
exports.update = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
};

/* DELETE */
exports.destroy = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
};
