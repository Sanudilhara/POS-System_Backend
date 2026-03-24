export default (sequelize, DataTypes) => {
  const CustomerReceivable = sequelize.define(
    "CustomerReceivable",
    {
      customerReceivableId: {
        field: "customer_receivable_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      customerId: {
        field: "customer_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      referenceType: {
        field: "reference_type",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      referenceId: {
        field: "reference_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      transactionDate: {
        field: "transaction_date",
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW,
      },
      dueDate: {
        field: "due_date",
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      initialAmount: {
        field: "initial_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      amountSettled: {
        field: "amount_settled",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      status: {
        field: "status",
        type: DataTypes.STRING(20),
        defaultValue: "Unpaid",
      },
    },
    {
      tableName: "customer_receivable",
      schema: "accounts",
      timestamps: false,
    }
  );

  CustomerReceivable.associate = (models) => {
    CustomerReceivable.belongsTo(models.Customer, {
      foreignKey: "customerId",
      as: "Customer",
    });

    CustomerReceivable.hasMany(models.CustomerPaymentLine, {
      foreignKey: "customerReceivableId",
      as: "CustomerPaymentLines",
    });
  };

  return CustomerReceivable;
};