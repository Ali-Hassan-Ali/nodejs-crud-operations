const User = require('../models/User');
const { validationResult } = require('express-validator');


exports.index = (req, res) => User.find().then(users => res.render('users/index', { title: 'Users CRUD', users }));

exports.create = async (req, res) => {res.render('users/create', { errors: {}, old: {} })};
//exports.store = (req, res) => User.create(req.body).then(() => res.redirect('/users'));
exports.store = async (req, res) =>
  !validationResult(req).isEmpty()
    ? res.render('users/create', { errors: Object.fromEntries(validationResult(req).array().map(e => [e.path || e.param, e.msg])), old: req.body })
    : User.create(req.body).then(() => res.redirect('/users')).catch(err => res.render('users/create', { errors: { general: err.message }, old: req.body }));

exports.edit = (req, res) => User.findById(req.params.id).then(user => user ? res.render('users/edit', { title: 'Edit User', user, errors: {}}) : res.status(404).send('User not found'));
//exports.update = (req, res) => User.findByIdAndUpdate(req.params.id, req.body, { new: true }).then(user => res.redirect('/users'));
exports.update = async (req, res) =>
  !validationResult(req).isEmpty()
    ? res.render('users/edit', { errors: Object.fromEntries(validationResult(req).array().map(e => [e.path || e.param, e.msg])), user: { _id: req.params.id, ...req.body } })
    : User.findByIdAndUpdate(req.params.id, req.body).then(() => res.redirect('/users')).catch(err => res.render('users/edit', { errors: { general: err.message }, user: { _id: req.params.id, ...req.body } }));


exports.show = (req, res) => User.findById(req.params.id).then(user => user ? res.render('users/show', { title: 'show User', user }) : res.status(404).send('User not found'));

//exports.destroy = (req, res) => User.findByIdAndDelete(req.params.id).then(() => res.redirect('/users'));
exports.destroy = async (req, res) => {
  if (!require('mongoose').Types.ObjectId.isValid(req.params.id)) return res.sendStatus(400);
  await User.findByIdAndDelete(req.params.id); res.redirect('/users');
};
