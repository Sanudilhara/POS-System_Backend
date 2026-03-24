import models from "../models/index.js";

const { Product, Category, Brand, UnitMeasure } = models;

// GET all products with category, brand, and unit measure
const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [["productId", "DESC"]],
      include: [
        {
          model: Category,
          as: "Category",
          attributes: ["categoryId", "categoryName", "code"],
        },
        {
          model: Brand,
          as: "Brand",
          attributes: ["brandId", "brandName"],
          required: false,
        },
        {
          model: UnitMeasure,
          as: "UnitMeasure",
          attributes: ["unitMeasureId", "unitMeasureCode", "name"],
        },
      ],
    });

    return res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    return res.status(500).json({
      error: "sula server error while fetching products",
      details: err.message,
    });
  }
};

// GET single product by id
const getProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id, {
      include: [
        {
          model: Category,
          as: "Category",
          attributes: ["categoryId", "categoryName", "code"],
        },
        {
          model: Brand,
          as: "Brand",
          attributes: ["brandId", "brandName"],
          required: false,
        },
        {
          model: UnitMeasure,
          as: "UnitMeasure",
          attributes: ["unitMeasureId", "unitMeasureCode", "name"],
        },
      ],
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    return res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    return res.status(500).json({
      error: "Internal server error while fetching product",
      details: err.message,
    });
  }
};

// CREATE product
const createProduct = async (req, res) => {
  console.log("[createProduct] req.body:", req.body);

  const {
    categoryId,
    brandId,
    productCode,
    barcode,
    productName,
    genericName,
    unitMeasureId,
    standardCost,
    sellingPrice,
    reorderPoint,
    maxStockQuantity,
    expiryReminderDays,
    isService,
    isActive,
    updatedBy,
  } = req.body;

  const missingFields = [];

  if (!categoryId) missingFields.push("categoryId");
  if (!productCode) missingFields.push("productCode");
  if (!productName) missingFields.push("productName");
  if (!unitMeasureId) missingFields.push("unitMeasureId");

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: "Missing required fields.",
      required: missingFields,
    });
  }

  try {
    const newProduct = await Product.create({
      categoryId,
      brandId: brandId || null,
      productCode,
      barcode: barcode || null,
      productName,
      genericName: genericName || null,
      unitMeasureId,
      standardCost: standardCost ? parseFloat(standardCost) : 0.0,
      sellingPrice: sellingPrice ? parseFloat(sellingPrice) : 0.0,
      reorderPoint: reorderPoint ? parseInt(reorderPoint, 10) : 0,
      maxStockQuantity: maxStockQuantity
        ? parseInt(maxStockQuantity, 10)
        : 0,
      expiryReminderDays: expiryReminderDays
        ? parseInt(expiryReminderDays, 10)
        : 0,
      isService: isService !== undefined ? isService : false,
      isActive: isActive !== undefined ? isActive : true,
      updatedBy: updatedBy || null,
      updatedDate: new Date(),
    });

    return res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
    return res.status(500).json({
      error: "Internal server error while creating product",
      details: err.message,
    });
  }
};

// UPDATE product
const updateProduct = async (req, res) => {
  const { id } = req.params;

  const {
    categoryId,
    brandId,
    productCode,
    barcode,
    productName,
    genericName,
    unitMeasureId,
    standardCost,
    sellingPrice,
    reorderPoint,
    maxStockQuantity,
    expiryReminderDays,
    isService,
    isActive,
    updatedBy,
  } = req.body;

  try {
    const [updated] = await Product.update(
      {
        categoryId,
        brandId: brandId || null,
        productCode,
        barcode: barcode || null,
        productName,
        genericName: genericName || null,
        unitMeasureId,
        standardCost: standardCost ? parseFloat(standardCost) : 0.0,
        sellingPrice: sellingPrice ? parseFloat(sellingPrice) : 0.0,
        reorderPoint: reorderPoint ? parseInt(reorderPoint, 10) : 0,
        maxStockQuantity: maxStockQuantity
          ? parseInt(maxStockQuantity, 10)
          : 0,
        expiryReminderDays: expiryReminderDays
          ? parseInt(expiryReminderDays, 10)
          : 0,
        isService: isService !== undefined ? isService : false,
        isActive: isActive !== undefined ? isActive : true,
        updatedBy: updatedBy || null,
        updatedDate: new Date(),
      },
      {
        where: { productId: id },
      }
    );

    if (!updated) {
      return res.status(404).json({ error: "Product not found." });
    }

    const product = await Product.findByPk(id, {
      include: [
        {
          model: Category,
          as: "Category",
          attributes: ["categoryId", "categoryName", "code"],
        },
        {
          model: Brand,
          as: "Brand",
          attributes: ["brandId", "brandName"],
          required: false,
        },
        {
          model: UnitMeasure,
          as: "UnitMeasure",
          attributes: ["unitMeasureId", "unitMeasureCode", "name"],
        },
      ],
    });

    return res.json(product);
  } catch (err) {
    console.error("Error updating product:", err);
    return res.status(500).json({
      error: "Internal server error while updating product",
      details: err.message,
    });
  }
};

// SOFT DELETE product
const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const [updated] = await Product.update(
      { isActive: false, updatedDate: new Date() },
      { where: { productId: id } }
    );

    if (!updated) {
      return res.status(404).json({ error: "Product not found." });
    }

    return res.json({ message: "Product deactivated successfully." });
  } catch (err) {
    console.error("Error deactivating product:", err);
    return res.status(500).json({
      error: "Internal server error while deactivating product",
      details: err.message,
    });
  }
};

export default {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};