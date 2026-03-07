const express = require('express');
const router = express.Router();
const cases = require('../controllers/caseController');
const { authMiddleware } = require('../middleware/auth');

router.use(authMiddleware);
router.post('/', cases.create);
router.get('/', cases.getAll);
router.get('/:id', cases.getById);
router.put('/:id', cases.update);
router.delete('/:id', cases.remove);

module.exports = router;
