import models from '../models/index.js';
const { Supplier } = models;

// GET all suppliers
const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll({ order: [['supplierId', 'DESC']] });
    res.json(suppliers);
  } catch (err) {
    console.error('Error fetching suppliers:', err);
    res.status(500).json({ error: 'Internal server error while fetching suppliers' });
  }
};

// CREATE supplier
const createSupplier = async (req, res) => {
  const {
    supplierName,
    contactPerson,
    contactNumber,
    paymentMethod,
    bankName,
    accountNumber,
    accountName,
    isActive
  } = req.body;

  if (!supplierName) {
    return res.status(400).json({ error: 'Supplier name is required' });
  }
  if (!contactPerson) {
    return res.status(400).json({ error: 'Contact person is required' });
  }
  if (!contactNumber) {
    return res.status(400).json({ error: 'Contact number is required' });
  }
  if (!paymentMethod) {
    return res.status(400).json({ error: 'Payment method is required' });
  }

  try {
    const newSupplier = await Supplier.create({
      supplierName,
      contactPerson,
      contactNumber,
      paymentMethod,
      bankName:      bankName      || null,
      accountNumber: accountNumber || null,
      accountName:   accountName   || null,
      isActive:      isActive !== undefined ? isActive : true
    });
    res.status(201).json(newSupplier);
  } catch (err) {
    console.error('Error creating supplier:', err);
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Contact number already registered to a supplier.' });
    }
    res.status(500).json({ error: 'Internal server error while creating supplier' });
  }
};

// UPDATE supplier
const updateSupplier = async (req, res) => {
  const { id } = req.params;
  const {
    supplierName, contactPerson, contactNumber, paymentMethod,
    bankName, accountNumber, accountName, isActive
  } = req.body;

  try {
    const [updated] = await Supplier.update(
      { supplierName, contactPerson, contactNumber, paymentMethod, bankName, accountNumber, accountName, isActive },
      { where: { supplierId: id } }
    );
    if (!updated) return res.status(404).json({ error: 'Supplier not found.' });
    const supplier = await Supplier.findByPk(id);
    res.json(supplier);
  } catch (err) {
    console.error('Error updating supplier:', err);
    res.status(500).json({ error: 'Internal server error while updating supplier' });
  }
};

// DELETE supplier (soft-delete via isActive)
const deleteSupplier = async (req, res) => {
  const { id } = req.params;
  try {
    const [updated] = await Supplier.update({ isActive: false }, { where: { supplierId: id } });
    if (!updated) return res.status(404).json({ error: 'Supplier not found.' });
    res.json({ message: 'Supplier deactivated successfully.' });
  } catch (err) {
    console.error('Error deactivating supplier:', err);
    res.status(500).json({ error: 'Internal server error while deactivating supplier' });
  }
};

export default { getSuppliers, createSupplier, updateSupplier, deleteSupplier };