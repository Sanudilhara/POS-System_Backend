export default (sequelize, DataTypes) => {
  const SalesReturn = sequelize.define(
    "SalesReturn",
    {
      salesReturnId: {
        field: "sales_return_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      salesId: {
        field: "sales_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      salesReturnNumber: {
        field: "sales_return_number",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      returnDate: {
        field: "return_date",
        type: DataTypes.DATE,
        allowNull: false,
      },
      netAmount: {
        field: "net_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      reason: {
        field: "reason",
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "sales_return",
      schema: "sales",
      timestamps: false,
    }
  );

  SalesReturn.associate = (models) => {
    SalesReturn.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    SalesReturn.belongsTo(models.Sales, {
      foreignKey: "salesId",
      as: "Sales",
    });

    SalesReturn.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    SalesReturn.hasMany(models.SalesReturnLine, {
      foreignKey: "salesReturnId",
      as: "SalesReturnLines",
    });
  };

  return SalesReturn;
};