export default (sequelize, DataTypes) => {
  const StockTransaction = sequelize.define(
    "StockTransaction",
    {
      stockTransactionId: {
        field: "stock_transaction_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      batchId: {
        field: "batch_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      transactionType: {
        field: "transaction_type",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      referenceId: {
        field: "reference_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      quantity: {
        field: "quantity",
        type: DataTypes.DECIMAL(18, 3),
        defaultValue: 0,
      },
      unitCost: {
        field: "unit_cost",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0,
      },
      transactionDate: {
        field: "transaction_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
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
      tableName: "stock_transaction",
      schema: "inventory",
      timestamps: false,
    }
  );

  StockTransaction.associate = (models) => {
    StockTransaction.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    StockTransaction.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    StockTransaction.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });

    StockTransaction.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });
  };

  return StockTransaction;
};