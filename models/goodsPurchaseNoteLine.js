export default (sequelize, DataTypes) => {
  const GoodsPurchaseNoteLine = sequelize.define(
    "GoodsPurchaseNoteLine",
    {
      goodsPurchaseNoteLineId: {
        field: "goods_purchase_note_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      goodsPurchaseNoteId: {
        field: "goods_purchase_note_id",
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
      quantityOrder: {
        field: "quantity_order",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
      quantityReceived: {
        field: "quantity_received",
        type: DataTypes.DECIMAL(18, 3),
        defaultValue: 0,
      },
      lineTotal: {
        field: "line_total",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      tableName: "goods_purchase_note_line",
      schema: "purchasing",
      timestamps: false,
    }
  );

  GoodsPurchaseNoteLine.associate = (models) => {
    GoodsPurchaseNoteLine.belongsTo(models.GoodsPurchaseNote, {
      foreignKey: "goodsPurchaseNoteId",
      as: "GoodsPurchaseNote",
    });

    GoodsPurchaseNoteLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });
  };

  return GoodsPurchaseNoteLine;
};