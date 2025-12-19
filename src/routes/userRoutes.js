const router = require('express').Router();
const controller = require('../controllers/userController');

router.get('/view', async (req, res) => {
  res.render('users/index', { title: 'Users CRUD' });
});

router.get('/', controller.index);
router.get('/:id', controller.show);
router.post('/', controller.store);
router.put('/:id', controller.update);
router.delete('/:id', controller.destroy);

module.exports = router;