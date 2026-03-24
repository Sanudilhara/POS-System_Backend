export default (sequelize, DataTypes) => {
  const CustomerPaymentLine = sequelize.define(
    "CustomerPaymentLine",
    {
      paymentLineId: {
        field: "payment_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      customerPaymentId: {
        field: "customer_payment_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      customerReceivableId: {
        field: "customer_receivable_id",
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
      tableName: "customer_payment_line",
      schema: "accounts",
      timestamps: false,
    }
  );

  CustomerPaymentLine.associate = (models) => {
    CustomerPaymentLine.belongsTo(models.CustomerPayment, {
      foreignKey: "customerPaymentId",
      as: "CustomerPayment",
    });

    CustomerPaymentLine.belongsTo(models.CustomerReceivable, {
      foreignKey: "customerReceivableId",
      as: "CustomerReceivable",
    });
  };

  return CustomerPaymentLine;
};