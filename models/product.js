export default (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      categoryId: {
        field: "category_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      brandId: {
        field: "brand_id",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      productCode: {
        field: "product_code",
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      barcode: {
        field: "barcode",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      productName: {
        field: "product_name",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      genericName: {
        field: "generic_name",
        type: DataTypes.STRING(200),
        allowNull: true,
      },
      unitMeasureId: {
        field: "unit_measure_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      standardCost: {
        field: "standard_cost",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      sellingPrice: {
        field: "selling_price",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      reorderPoint: {
        field: "reorder_point",
        type: DataTypes.SMALLINT,
        defaultValue: 0,
      },
      maxStockQuantity: {
        field: "max_stock_quantity",
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      expiryReminderDays: {
        field: "expiry_reminder_days",
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      isService: {
        field: "is_service",
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      isActive: {
        field: "is_active",
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedBy: {
        field: "updated_by",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      updatedDate: {
        field: "updated_date",
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "product",
      schema: "inventory",
      timestamps: false,
    }
  );

  Product.associate = (models) => {
    Product.belongsTo(models.Category, {
      foreignKey: "categoryId",
      as: "Category",
    });

    Product.belongsTo(models.Brand, {
      foreignKey: "brandId",
      as: "Brand",
    });

    Product.belongsTo(models.UnitMeasure, {
      foreignKey: "unitMeasureId",
      as: "UnitMeasure",
    });

    Product.hasMany(models.ProductBatch, {
      foreignKey: "productId",
      as: "ProductBatches",
    });

    Product.hasMany(models.LocationStock, {
      foreignKey: "productId",
      as: "LocationStocks",
    });

    Product.hasMany(models.SalesLine, {
      foreignKey: "productId",
      as: "SalesLines",
    });
  };

  return Product;
};