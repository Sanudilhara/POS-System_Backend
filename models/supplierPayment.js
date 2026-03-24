export default (sequelize, DataTypes) => {
  const SupplierPayment = sequelize.define(
    "SupplierPayment",
    {
      supplierPaymentId: {
        field: "supplier_payment_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      supplierId: {
        field: "supplier_id",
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
      accountName: {
        field: "account_name",
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      accountNumber: {
        field: "account_number",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
    },
    {
      tableName: "supplier_payment",
      schema: "accounts",
      timestamps: false,
    }
  );

  SupplierPayment.associate = (models) => {
    SupplierPayment.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    SupplierPayment.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    SupplierPayment.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    SupplierPayment.hasMany(models.SupplierPaymentLine, {
      foreignKey: "supplierPaymentId",
      as: "SupplierPaymentLines",
    });
  };

  return SupplierPayment;
};