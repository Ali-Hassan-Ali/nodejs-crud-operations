const User = require('../models/User');


exports.index = (req, res) => User.find().then(users => res.render('users/index', { title: 'Users CRUD', users }));

exports.create = async (req, res) => {res.render('users/create')};
exports.store = (req, res) => User.create(req.body).then(() => res.redirect('/users'));

exports.edit = (req, res) => User.findById(req.params.id).then(user => user ? res.render('users/edit', { title: 'Edit User', user }) : res.status(404).send('User not found'));
exports.update = (req, res) => User.findByIdAndUpdate(req.params.id, req.body, { new: true }).then(user => res.redirect('/users'));

exports.show = (req, res) => User.findById(req.params.id).then(user => user ? res.render('users/show', { title: 'show User', user }) : res.status(404).send('User not found'));

exports.destroy = (req, res) => User.findByIdAndDelete(req.params.id).then(() => res.redirect('/users'));