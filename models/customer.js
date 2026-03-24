export default (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
    {
      customerId: {
        field: "customer_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      customerName: {
        field: "customer_name",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      contactNumber: {
        field: "contact_number",
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      creditLimit: {
        field: "credit_limit",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
      },
      balance: {
        field: "balance",
        type: DataTypes.DECIMAL(18, 2),
        defaultValue: 0.0,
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
    },
    {
      tableName: "customer",
      schema: "sales",
      timestamps: false,
    }
  );

  Customer.associate = (models) => {
    Customer.hasMany(models.Sales, {
      foreignKey: "customerId",
      as: "Sales",
    });

    Customer.hasMany(models.CustomerReceivable, {
      foreignKey: "customerId",
      as: "CustomerReceivables",
    });

    Customer.hasMany(models.CustomerPayment, {
      foreignKey: "customerId",
      as: "CustomerPayments",
    });
  };

  return Customer;
};