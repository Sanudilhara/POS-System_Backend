export default (sequelize, DataTypes) => {
  const ProductBatch = sequelize.define(
    "ProductBatch",
    {
      batchId: {
        field: "batch_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      goodsReceiveNoteLineId: {
        field: "goods_receive_note_line_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      availableQuantity: {
        field: "available_quantity",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
      unitCost: {
        field: "unit_cost",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      sellingPrice: {
        field: "selling_price",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      expiryDate: {
        field: "expiry_date",
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      receivedDate: {
        field: "received_date",
        type: DataTypes.DATE,
        allowNull: false,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "product_batch",
      schema: "inventory",
      timestamps: false,
    }
  );

  ProductBatch.associate = (models) => {
    ProductBatch.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    ProductBatch.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    ProductBatch.belongsTo(models.GoodsReceiveNoteLine, {
      foreignKey: "goodsReceiveNoteLineId",
      as: "GoodsReceiveNoteLine",
    });

    ProductBatch.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    ProductBatch.hasMany(models.LocationStock, {
      foreignKey: "batchId",
      as: "LocationStocks",
    });

    ProductBatch.hasMany(models.StockTransaction, {
      foreignKey: "batchId",
      as: "StockTransactions",
    });

    ProductBatch.hasMany(models.StockTransferLine, {
      foreignKey: "batchId",
      as: "StockTransferLines",
    });

    ProductBatch.hasMany(models.SalesLine, {
      foreignKey: "batchId",
      as: "SalesLines",
    });

    ProductBatch.hasMany(models.SalesReturnLine, {
      foreignKey: "batchId",
      as: "SalesReturnLines",
    });

    ProductBatch.hasMany(models.SupplierReturnLine, {
      foreignKey: "batchId",
      as: "SupplierReturnLines",
    });

    ProductBatch.hasMany(models.SalesHoldLine, {
      foreignKey: "batchId",
      as: "SalesHoldLines",
    });
  };

  return ProductBatch;
};