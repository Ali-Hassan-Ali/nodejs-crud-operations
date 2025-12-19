const router = require('express').Router();
const controller = require('../controllers/userController');

router.get('/', controller.index);
router.get('/create', controller.create);
router.post('/store', controller.store);
router.get('/:id/edit', controller.edit);
router.get('/:id/show', controller.show);
router.post('/:id/update', controller.update);
router.post('/:id/delete', controller.destroy);

module.exports = router;