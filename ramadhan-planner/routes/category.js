const express = require('express');
const router = express.Router();

const verifyToken = require('../middlewares/auth');
const categoryController = require('../controllers/categoryController');

// Public routes (no auth required)
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

// Protected routes (auth required)
router.post('/', verifyToken, categoryController.createCategory);
router.put('/:id', verifyToken, categoryController.updateCategory);
router.delete('/:id', verifyToken, categoryController.deleteCategory);

module.exports = router;
