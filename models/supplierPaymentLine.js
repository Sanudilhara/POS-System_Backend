export default (sequelize, DataTypes) => {
  const SupplierPaymentLine = sequelize.define(
    "SupplierPaymentLine",
    {
      paymentLineId: {
        field: "payment_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      supplierPaymentId: {
        field: "supplier_payment_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      supplierPayableId: {
        field: "supplier_payable_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      amountApplied: {
        field: "amount_applied",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
    },
    {
      tableName: "supplier_payment_line",
      schema: "accounts",
      timestamps: false,
    }
  );

  SupplierPaymentLine.associate = (models) => {
    SupplierPaymentLine.belongsTo(models.SupplierPayment, {
      foreignKey: "supplierPaymentId",
      as: "SupplierPayment",
    });

    // Assuming supplierPayableId refers to GoodsReceiveNoteLine
    SupplierPaymentLine.belongsTo(models.GoodsReceiveNoteLine, {
      foreignKey: "supplierPayableId",
      as: "GoodsReceiveNoteLine",
    });
  };

  return SupplierPaymentLine;
};