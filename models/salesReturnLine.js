export default (sequelize, DataTypes) => {
  const SalesReturnLine = sequelize.define(
    "SalesReturnLine",
    {
      salesReturnLineId: {
        field: "sales_return_line_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      salesReturnId: {
        field: "sales_return_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      salesLineId: {
        field: "sales_line_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      batchId: {
        field: "batch_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      returnQuantity: {
        field: "return_quantity",
        type: DataTypes.DECIMAL(18, 3),
        defaultValue: 0,
      },
      unitPrice: {
        field: "unit_price",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      lineDiscount: {
        field: "line_discount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      lineTotal: {
        field: "line_total",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      tableName: "sales_return_line",
      schema: "sales",
      timestamps: false,
    }
  );

  SalesReturnLine.associate = (models) => {
    SalesReturnLine.belongsTo(models.SalesReturn, {
      foreignKey: "salesReturnId",
      as: "SalesReturn",
    });

    SalesReturnLine.belongsTo(models.SalesLine, {
      foreignKey: "salesLineId",
      as: "SalesLine",
    });

    SalesReturnLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    SalesReturnLine.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });
  };

  return SalesReturnLine;
};