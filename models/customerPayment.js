export default (sequelize, DataTypes) => {
  const CustomerPayment = sequelize.define(
    "CustomerPayment",
    {
      customerPaymentId: {
        field: "customer_payment_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      customerId: {
        field: "customer_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      paymentType: {
        field: "payment_type",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      transactionNumber: {
        field: "transaction_number",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      paymentDate: {
        field: "payment_date",
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      paymentMethod: {
        field: "payment_method",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      referenceNumber: {
        field: "reference_number",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      paidAmount: {
        field: "paid_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      unappliedAmount: {
        field: "unapplied_amount",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      isCancelled: {
        field: "is_cancelled",
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      bankName: {
        field: "bank_name",
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      accountNumber: {
        field: "account_number",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      accountName: {
        field: "account_name",
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      tableName: "customer_payment",
      schema: "accounts",
      timestamps: false,
    }
  );

  CustomerPayment.associate = (models) => {
    CustomerPayment.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    CustomerPayment.belongsTo(models.Customer, {
      foreignKey: "customerId",
      as: "Customer",
    });

    CustomerPayment.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    CustomerPayment.hasMany(models.CustomerPaymentLine, {
      foreignKey: "customerPaymentId",
      as: "CustomerPaymentLines",
    });
  };

  return CustomerPayment;
};