import express from 'express';
const router = express.Router();
import supplierController from '../controllers/supplierController.js';

router.get('/',    supplierController.getSuppliers);
router.post('/',   supplierController.createSupplier);
router.put('/:id', supplierController.updateSupplier);
router.delete('/:id', supplierController.deleteSupplier);

export default router;
