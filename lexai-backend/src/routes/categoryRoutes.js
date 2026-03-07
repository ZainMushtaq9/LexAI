const express = require('express');
const router = express.Router();
const cat = require('../controllers/officeController');

router.get('/', cat.getCategories);
router.get('/:id', cat.getCategoryById);

module.exports = router;
