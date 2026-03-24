import models from '../models/index.js';
const { Customer } = models;

// GET all active customers
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll({ order: [['customerId', 'DESC']] });
    res.json(customers);
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({ error: 'Internal  server error while fetching customers' , errorDetails: err.message  });
  }
};

// POST to create a new customer
const createCustomer = async (req, res) => {
  const { customerName, contactNumber, creditLimit, isActive } = req.body;

  if (!customerName) {
    return res.status(400).json({ error: 'Customer name is required.' });
  }
  if (!contactNumber) {
    return res.status(400).json({ error: 'Contact number is required.' });
  }

  try {
    const newCustomer = await Customer.create({
      customerName,
      contactNumber,
      creditLimit: parseFloat(creditLimit) || 0.00,
      balance:     0.00,
      isActive:    isActive !== undefined ? isActive : true
    });
    res.status(201).json(newCustomer);
  } catch (err) {
    console.error('Error creating customer:', err);
    res.status(500).json({ error: 'Internal server error while creating customer' });
  }
};

// UPDATE customer
const updateCustomer = async (req, res) => {
  const { id } = req.params;
  const { customerName, contactNumber, creditLimit, isActive } = req.body;

  try {
    const [updated] = await Customer.update(
      { customerName, contactNumber, creditLimit, isActive },
      { where: { customerId: id } }
    );
    if (!updated) return res.status(404).json({ error: 'Customer not found.' });
    const customer = await Customer.findByPk(id);
    res.json(customer);
  } catch (err) {
    console.error('Error updating customer:', err);
    res.status(500).json({ error: 'Internal server error while updating customer' });
  }
};

// DELETE customer (soft-delete via isActive)
const deleteCustomer = async (req, res) => {
  const { id } = req.params;
  try {
    const [updated] = await Customer.update({ isActive: false }, { where: { customerId: id } });
    if (!updated) return res.status(404).json({ error: 'Customer not found.' });
    res.json({ message: 'Customer deactivated successfully.' });
  } catch (err) {
    console.error('Error deactivating customer:', err);
    res.status(500).json({ error: 'Internal server error while deactivating customer' });
  }
};

export default { getCustomers, createCustomer, updateCustomer, deleteCustomer };
