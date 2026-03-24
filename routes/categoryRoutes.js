import express from 'express';
const router = express.Router();
import categoryController from '../controllers/categoryController.js';

router.get('/',    categoryController.getCategories);
router.post('/',   categoryController.createCategory);
router.delete('/', categoryController.wipeCategories);
router.delete('/:id', categoryController.deleteCategory);

export default router;
