// import express validator
const { body } = require('express-validator');

// Definisikan validasi untuk todo
const validateTodo = [
  body('title').notEmpty().withMessage('Title is required'),

  body('description').optional().isString(),

  body('status').optional().isIn(['pending', 'completed']).withMessage('Status must be pending or completed'),

  body('priority').optional().isIn(['low', 'normal', 'high']).withMessage('Priority must be low, normal, or high'),

  body('categoryId').optional().isInt().withMessage('Category ID must be a number'),
];

module.exports = { validateTodo };
