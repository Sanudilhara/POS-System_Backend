import express from 'express';
const router = express.Router();
import customerController from '../controllers/customerController.js';

router.get('/',    customerController.getCustomers);
router.post('/',   customerController.createCustomer);
router.put('/:id', customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

export default router;
