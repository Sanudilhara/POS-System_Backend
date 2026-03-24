export default (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    "Payment",
    {
      paymentId: {
        field: "payment_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      salesId: {
        field: "sales_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      paymentMethod: {
        field: "payment_method",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      amount: {
        field: "amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      referenceNumber: {
        field: "reference_number",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      paidDate: {
        field: "paid_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "payment",
      schema: "sales",
      timestamps: false,
    }
  );

  Payment.associate = (models) => {
    Payment.belongsTo(models.Sales, {
      foreignKey: "salesId",
      as: "Sales",
    });
  };

  return Payment;
};