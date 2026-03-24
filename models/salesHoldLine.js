export default (sequelize, DataTypes) => {
  const SalesHoldLine = sequelize.define(
    "SalesHoldLine",
    {
      holdLineId: {
        field: "hold_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      holdId: {
        field: "hold_id",
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      productCode: {
        field: "product_code",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      productName: {
        field: "product_name",
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      batchId: {
        field: "batch_id",
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      quantity: {
        field: "quantity",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: true,
      },
      unitPrice: {
        field: "unit_price",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      discount: {
        field: "discount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      tableName: "sales_hold_line",
      schema: "sales",
      timestamps: false,
    }
  );

  SalesHoldLine.associate = (models) => {
    SalesHoldLine.belongsTo(models.SalesHold, {
      foreignKey: "holdId",
      as: "SalesHold",
    });

    SalesHoldLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    SalesHoldLine.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });
  };

  return SalesHoldLine;
};