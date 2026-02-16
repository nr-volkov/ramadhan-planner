const prisma = require('../prisma/client');

// GET all todos (user's own todos)
const getAllTodos = async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      where: { userId: req.userId },
      include: {
        category: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).send({
      success: true,
      message: 'Get all todos successfully',
      data: todos,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// GET todo by ID
const getTodoById = async (req, res) => {
  const { id } = req.params;

  try {
    const todo = await prisma.todo.findUnique({
      where: { id: Number(id), userId: req.userId },
      include: {
        category: true,
      },
    });

    if (!todo) {
      return res.status(404).send({
        success: false,
        message: 'Todo not found',
      });
    }

    res.status(200).send({
      success: true,
      message: `Get todo by ID: ${id}`,
      data: todo,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// CREATE todo
const createTodo = async (req, res) => {
  const { title, description, status, priority, dueDate, categoryId } = req.body;

  try {
    const todo = await prisma.todo.create({
      data: {
        title,
        description,
        status: status || 'pending',
        priority: priority || 'normal',
        dueDate: dueDate ? new Date(dueDate) : null,
        categoryId: categoryId ? Number(categoryId) : null,
        userId: req.userId,
      },
      include: {
        category: true,
      },
    });

    res.status(201).send({
      success: true,
      message: 'Todo created successfully',
      data: todo,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// UPDATE todo
const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, dueDate, categoryId } = req.body;

  try {
    const todo = await prisma.todo.update({
      where: { id: Number(id), userId: req.userId },
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        categoryId: categoryId ? Number(categoryId) : null,
      },
      include: {
        category: true,
      },
    });

    res.status(200).send({
      success: true,
      message: 'Todo updated successfully',
      data: todo,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// DELETE todo
const deleteTodo = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.todo.delete({
      where: { id: Number(id), userId: req.userId },
    });

    res.status(200).send({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// GET todos by status
const getTodosByStatus = async (req, res) => {
  const { status } = req.params;

  try {
    const todos = await prisma.todo.findMany({
      where: { userId: req.userId, status },
      include: {
        category: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).send({
      success: true,
      message: `Get todos with status: ${status}`,
      data: todos,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// UPDATE todo status (quick toggle)
const toggleTodoStatus = async (req, res) => {
  const { id } = req.params;

  try {
    const todo = await prisma.todo.findUnique({
      where: { id: Number(id), userId: req.userId },
    });

    if (!todo) {
      return res.status(404).send({
        success: false,
        message: 'Todo not found',
      });
    }

    const newStatus = todo.status === 'pending' ? 'completed' : 'pending';

    const updatedTodo = await prisma.todo.update({
      where: { id: Number(id), userId: req.userId },
      data: { status: newStatus },
      include: {
        category: true,
      },
    });

    res.status(200).send({
      success: true,
      message: 'Todo status toggled successfully',
      data: updatedTodo,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodosByStatus,
  toggleTodoStatus,
};
