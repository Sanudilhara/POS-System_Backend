export default (sequelize, DataTypes) => {
  const Expenses = sequelize.define(
    "Expenses",
    {
      expensesId: {
        field: "expenses_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      expensesCategoryId: {
        field: "expenses_category_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      expensesDate: {
        field: "expenses_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      description: {
        field: "description",
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      amount: {
        field: "amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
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
      tableName: "expenses",
      schema: "accounts",
      timestamps: false,
    }
  );

  Expenses.associate = (models) => {
    Expenses.belongsTo(models.ExpensesCategory, {
      foreignKey: "expensesCategoryId",
      as: "ExpensesCategory",
    });

    Expenses.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    Expenses.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });
  };

  return Expenses;
};