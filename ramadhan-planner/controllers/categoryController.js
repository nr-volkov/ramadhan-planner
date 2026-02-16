const prisma = require('../prisma/client');

// GET all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },
    });

    res.status(200).send({
      success: true,
      message: 'Get all categories successfully',
      data: categories,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// GET category by ID
const getCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await prisma.category.findUnique({
      where: { id: Number(id) },
    });

    if (!category) {
      return res.status(404).send({
        success: false,
        message: 'Category not found',
      });
    }

    res.status(200).send({
      success: true,
      message: `Get category by ID: ${id}`,
      data: category,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// CREATE category
const createCategory = async (req, res) => {
  try {
    const category = await prisma.category.create({
      data: {
        name: req.body.name,
        color: req.body.color,
      },
    });

    res.status(201).send({
      success: true,
      message: 'Category created successfully',
      data: category,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// UPDATE category
const updateCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await prisma.category.update({
      where: { id: Number(id) },
      data: {
        name: req.body.name,
        color: req.body.color,
      },
    });

    res.status(200).send({
      success: true,
      message: 'Category updated successfully',
      data: category,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

// DELETE category
const deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.category.delete({
      where: { id: Number(id) },
    });

    res.status(200).send({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
