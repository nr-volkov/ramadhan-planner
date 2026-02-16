const express = require('express');
const router = express.Router();

const verifyToken = require('../middlewares/auth');
const todoController = require('../controllers/todoController');
const { validateTodo } = require('../utils/validators/todo');

// Protected routes (auth required)
router.get('/', verifyToken, todoController.getAllTodos);
router.get('/:id', verifyToken, todoController.getTodoById);
router.post('/', verifyToken, validateTodo, todoController.createTodo);
router.put('/:id', verifyToken, validateTodo, todoController.updateTodo);
router.delete('/:id', verifyToken, todoController.deleteTodo);

// Additional routes
router.get('/status/:status', verifyToken, todoController.getTodosByStatus);
router.patch('/:id/toggle', verifyToken, todoController.toggleTodoStatus);

module.exports = router;
