export default (sequelize, DataTypes) => {
  const Supplier = sequelize.define(
    "Supplier",
    {
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      supplierName: {
        field: "supplier_name",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      contactPerson: {
        field: "contact_person",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      contactNumber: {
        field: "contact_number",
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      paymentMethod: {
        field: "payment_method",
        type: DataTypes.STRING(20),
        allowNull: false,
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
      isActive: {
        field: "is_active",
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedDate: {
        field: "updated_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "supplier",
      schema: "purchasing",
      timestamps: false,
    }
  );

  Supplier.associate = (models) => {
    Supplier.hasMany(models.ProductBatch, {
      foreignKey: "supplierId",
      as: "ProductBatches",
    });

    Supplier.hasMany(models.GoodsPurchaseNote, {
      foreignKey: "supplierId",
      as: "GoodsPurchaseNotes",
    });

    Supplier.hasMany(models.GoodsReceiveNote, {
      foreignKey: "supplierId",
      as: "GoodsReceiveNotes",
    });

    Supplier.hasMany(models.SupplierReturn, {
      foreignKey: "supplierId",
      as: "SupplierReturns",
    });

    Supplier.hasMany(models.SupplierPayment, {
      foreignKey: "supplierId",
      as: "SupplierPayments",
    });

    Supplier.hasMany(models.SupplierReturnCredit, {
      foreignKey: "supplierId",
      as: "SupplierReturnCredits",
    });

    Supplier.hasMany(models.SupplierSettlement, {
      foreignKey: "supplierId",
      as: "SupplierSettlements",
    });
  };

  return Supplier;
};