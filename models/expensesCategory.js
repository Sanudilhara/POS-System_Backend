export default (sequelize, DataTypes) => {
  const ExpensesCategory = sequelize.define(
    "ExpensesCategory",
    {
      expensesCategoryId: {
        field: "expenses_category_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      expensesCategoryName: {
        field: "expenses_category_name",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "expenses_category",
      schema: "accounts",
      timestamps: false,
    }
  );

  ExpensesCategory.associate = (models) => {
    ExpensesCategory.hasMany(models.Expenses, {
      foreignKey: "expensesCategoryId",
      as: "Expenses",
    });
  };

  return ExpensesCategory;
};