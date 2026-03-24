export default (sequelize, DataTypes) => {
  const SupplierReturnCredit = sequelize.define(
    "SupplierReturnCredit",
    {
      returnCreditId: {
        field: "return_credit_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      supplierReturnId: {
        field: "supplier_return_id",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      returnDate: {
        field: "return_date",
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      creditAmount: {
        field: "credit_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      appliedAmount: {
        field: "applied_amount",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      remainingAmount: {
        field: "remaining_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      description: {
        field: "description",
        type: DataTypes.STRING(255),
        allowNull: true,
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
    },
    {
      tableName: "supplier_return_credit",
      schema: "accounts",
      timestamps: false,
    }
  );

  SupplierReturnCredit.associate = (models) => {
    SupplierReturnCredit.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    SupplierReturnCredit.belongsTo(models.SupplierReturn, {
      foreignKey: "supplierReturnId",
      as: "SupplierReturn",
    });

    SupplierReturnCredit.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    SupplierReturnCredit.hasMany(models.SupplierSettlement, {
      foreignKey: "creditId",
      as: "SupplierSettlements",
    });
  };

  return SupplierReturnCredit;
};