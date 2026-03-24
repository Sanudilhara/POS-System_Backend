export default (sequelize, DataTypes) => {
  const GoodsReceiveNoteLine = sequelize.define(
    "GoodsReceiveNoteLine",
    {
      goodsReceiveNoteLineId: {
        field: "goods_receive_note_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      goodsReceiveNoteId: {
        field: "goods_receive_note_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      unitPrice: {
        field: "unit_price",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      quantityReceived: {
        field: "quantity_received",
        type: DataTypes.DECIMAL(18, 3),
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
      tableName: "goods_receive_note_line",
      schema: "purchasing",
      timestamps: false,
    }
  );

  GoodsReceiveNoteLine.associate = (models) => {
    GoodsReceiveNoteLine.belongsTo(models.GoodsReceiveNote, {
      foreignKey: "goodsReceiveNoteId",
      as: "GoodsReceiveNote",
    });

    GoodsReceiveNoteLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    GoodsReceiveNoteLine.hasMany(models.ProductBatch, {
      foreignKey: "goodsReceiveNoteLineId",
      as: "ProductBatches",
    });

    GoodsReceiveNoteLine.hasMany(models.SupplierReturnLine, {
      foreignKey: "goodsReceiveNoteLineId",
      as: "SupplierReturnLines",
    });

    GoodsReceiveNoteLine.hasMany(models.SupplierPaymentLine, {
      foreignKey: "supplierPayableId",
      as: "SupplierPaymentLines",
    });
  };

  return GoodsReceiveNoteLine;
};