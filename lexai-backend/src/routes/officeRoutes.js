const express = require('express');
const router = express.Router();
const office = require('../controllers/officeController');

router.get('/', office.getAll);
router.get('/:id', office.getById);

module.exports = router;
