import models from '../models/index.js';
const { Category } = models;

// GET all categories (with optional parent info)
const getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      order: [['categoryName', 'ASC']],
      include: [{ model: Category, as: 'parentCategory', attributes: ['categoryId', 'categoryName'] }]
    });
    res.json(categories);
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ error: 'Internal server error while fetching categories' });
  }
};

// POST to create a new category
const createCategory = async (req, res) => {
  const { code, categoryName, parentCategoryId } = req.body;

  if (!code || !categoryName) {
    return res.status(400).json({ error: 'Category code and name are required.' });
  }

  try {
    const newCategory = await Category.create({
      code: code.toUpperCase(),
      categoryName: categoryName.toUpperCase(),
      parentCategoryId: parentCategoryId || null,
    });
    res.status(201).json(newCategory);
  } catch (err) {
    console.error('Error creating category:', err);
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Category code already exists.' });
    }
    res.status(500).json({ error: 'Internal server error while creating category' });
  }
};

// DELETE single category by id
const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCount = await Category.destroy({ where: { categoryId: id } });
    if (deletedCount === 0) {
      return res.status(404).json({ error: 'Category not found.' });
    }
    res.json({ message: 'Category deleted.', id });
  } catch (err) {
    console.error('Error deleting category:', err);
    res.status(500).json({ error: 'Internal server error during deletion' });
  }
};

// DELETE all categories
const wipeCategories = async (req, res) => {
  try {
    await Category.destroy({ where: {}, truncate: true, cascade: true });
    res.json({ message: 'All categories successfully deleted.' });
  } catch (err) {
    console.error('Error destroying categories:', err);
    res.status(500).json({ error: 'Internal server error during deletion' });
  }
};

export default { getCategories, createCategory, deleteCategory, wipeCategories };
