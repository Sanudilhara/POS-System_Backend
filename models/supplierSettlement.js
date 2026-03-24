export default (sequelize, DataTypes) => {
  const SupplierSettlement = sequelize.define(
    "SupplierSettlement",
    {
      supplierSettlementId: {
        field: "supplier_settlement_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      payableId: {
        field: "payable_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      creditId: {
        field: "credit_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      paymentId: {
        field: "payment_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      settlementAmount: {
        field: "settlement_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      settlementDate: {
        field: "settlement_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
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
      tableName: "supplier_settlement",
      schema: "accounts",
      timestamps: false,
    }
  );

  SupplierSettlement.associate = (models) => {
    SupplierSettlement.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    SupplierSettlement.belongsTo(models.SupplierReturnCredit, {
      foreignKey: "creditId",
      as: "SupplierReturnCredit",
    });

    SupplierSettlement.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });
  };

  return SupplierSettlement;
};