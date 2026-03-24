export default (sequelize, DataTypes) => {
  const SupplierReturn = sequelize.define(
    "SupplierReturn",
    {
      supplierReturnId: {
        field: "supplier_return_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      supplierReturnNumber: {
        field: "supplier_return_number",
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      returnedBy: {
        field: "returned_by",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      reason: {
        field: "reason",
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      returnDate: {
        field: "return_date",
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      netAmount: {
        field: "net_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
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
      tableName: "supplier_return",
      schema: "purchasing",
      timestamps: false,
    }
  );

  SupplierReturn.associate = (models) => {
    SupplierReturn.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    SupplierReturn.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    SupplierReturn.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    SupplierReturn.hasMany(models.SupplierReturnLine, {
      foreignKey: "supplierReturnId",
      as: "SupplierReturnLines",
    });

    SupplierReturn.hasMany(models.SupplierReturnCredit, {
      foreignKey: "supplierReturnId",
      as: "SupplierReturnCredits",
    });
  };

  return SupplierReturn;
};