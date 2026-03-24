export default (sequelize, DataTypes) => {
  const SupplierReturnLine = sequelize.define(
    "SupplierReturnLine",
    {
      supplierReturnLineId: {
        field: "supplier_return_line_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      supplierReturnId: {
        field: "supplier_return_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      goodsReceiveNoteLineId: {
        field: "goods_receive_note_line_id",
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
      quantityReturn: {
        field: "quantity_return",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
      unitCost: {
        field: "unit_cost",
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
      tableName: "supplier_return_line",
      schema: "purchasing",
      timestamps: false,
    }
  );

  SupplierReturnLine.associate = (models) => {
    SupplierReturnLine.belongsTo(models.SupplierReturn, {
      foreignKey: "supplierReturnId",
      as: "SupplierReturn",
    });

    SupplierReturnLine.belongsTo(models.GoodsReceiveNoteLine, {
      foreignKey: "goodsReceiveNoteLineId",
      as: "GoodsReceiveNoteLine",
    });

    SupplierReturnLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    SupplierReturnLine.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });
  };

  return SupplierReturnLine;
};