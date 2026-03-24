export default (sequelize, DataTypes) => {
  const SalesLine = sequelize.define(
    "SalesLine",
    {
      salesLineId: {
        field: "sales_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      salesId: {
        field: "sales_id",
        type: DataTypes.BIGINT,
        allowNull: false,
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
      quantity: {
        field: "quantity",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
      unitCost: {
        field: "unit_cost",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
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
      isReturned: {
        field: "is_returned",
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      returnedQuantity: {
        field: "returned_quantity",
        type: DataTypes.DECIMAL(18, 3),
        defaultValue: 0,
      },
    },
    {
      tableName: "sales_line",
      schema: "sales",
      timestamps: false,
    }
  );

  SalesLine.associate = (models) => {
    SalesLine.belongsTo(models.Sales, {
      foreignKey: "salesId",
      as: "Sales",
    });

    SalesLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    SalesLine.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });

    SalesLine.hasOne(models.SalesReturnLine, {
      foreignKey: "salesLineId",
      as: "SalesReturnLine",
    });
  };

  return SalesLine;
};