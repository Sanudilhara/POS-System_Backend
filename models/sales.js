export default (sequelize, DataTypes) => {
  const Sales = sequelize.define(
    "Sales",
    {
      salesId: {
        field: "sales_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      invoiceNumber: {
        field: "invoice_number",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      customerId: {
        field: "customer_id",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      salesDate: {
        field: "sales_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      totalAmount: {
        field: "total_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      discount: {
        field: "discount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      taxRate: {
        field: "tax_rate",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      netAmount: {
        field: "net_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      cash: {
        field: "cash",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      creditAmount: {
        field: "credit_amount",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "sales",
      schema: "sales",
      timestamps: false,
    }
  );

  Sales.associate = (models) => {
    Sales.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    Sales.belongsTo(models.Customer, {
      foreignKey: "customerId",
      as: "Customer",
    });

    Sales.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    Sales.hasMany(models.SalesLine, {
      foreignKey: "salesId",
      as: "SalesLines",
    });

    Sales.hasMany(models.Payment, {
      foreignKey: "salesId",
      as: "Payments",
    });

    Sales.hasOne(models.SalesReturn, {
      foreignKey: "salesId",
      as: "SalesReturn",
    });
  };

  return Sales;
};