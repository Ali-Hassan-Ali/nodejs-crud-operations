const router = require('express').Router();
const controller = require('../controllers/userController');
const { body } = require('express-validator');
const validator = require('../validators/userValidator');

router.get('/', controller.index);
router.get('/create', controller.create);
router.post('/store', ...validator.store, controller.store);
//router.post('/store', body('name').notEmpty().withMessage('Name is required'), body('email').isEmail().withMessage('Email is invalid'), controller.store);
router.get('/:id/edit', controller.edit);
router.get('/:id/show', controller.show);
router.post('/:id/update', ...validator.update, controller.update);
//router.post('/:id/update', body('name').notEmpty().withMessage('Name is required'), body('email').isEmail().withMessage('Email is invalid'), controller.update);
router.post('/:id/delete', controller.destroy);

module.exports = router;